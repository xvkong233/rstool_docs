"""Export documented command icons from the Rhino toolbar and Grasshopper sources.

Usage: python sync_command_icons.py --toolbar-root PATH [--write]
Without --write this only audits bindings. Requires Pillow and, for current
vector RUI files, Rhino's resvg_rhino library. Rhino need not be running.
The plugin repository is always read-only; exports go to the docs repository.
For a current release sync, point --toolbar-root to the directory containing
RSTool.rui and use --active-only to preserve historical artwork. Add
--grasshopper-root for bitmap resources and --rendered-grasshopper for the
output of export_grasshopper_icons.ps1.
"""

import argparse
import base64
import ctypes
import io
import json
import os
import re
import xml.etree.ElementTree as ET
from functools import cache
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SVG = "{http://www.w3.org/2000/svg}"
XLINK = "{http://www.w3.org/1999/xlink}"
COMMAND = re.compile(r"^\s*!?\s*(?:_?NoEcho\s+)?[_-]?([A-Za-z][A-Za-z0-9_]*)\b", re.I)


def macro_command(macro):
    match = COMMAND.match(macro.findtext("script") or "") if macro is not None else None
    return match.group(1) if match else None


class SvgTransform(ctypes.Structure):
    _fields_ = [(name, ctypes.c_float) for name in ("a", "b", "c", "d", "e", "f")]


class SvgSize(ctypes.Structure):
    _fields_ = [("width", ctypes.c_float), ("height", ctypes.c_float)]


@cache
def svg_renderer(path):
    if path is None:
        program_files = Path(os.environ.get("ProgramW6432", r"C:\Program Files"))
        candidates = [program_files / f"Rhino {v}" / "System/resvg_rhino.dll" for v in (9, 8)]
        path = next((candidate for candidate in candidates if candidate.is_file()), None)
    if path is None:
        raise RuntimeError("Rhino's SVG renderer was not found. Pass --resvg with the library path.")
    renderer = ctypes.CDLL(str(path.resolve()))
    ptr = ctypes.c_void_p
    renderer.resvg_options_create.restype = ptr
    renderer.resvg_options_destroy.argtypes = [ptr]
    renderer.resvg_options_destroy.restype = None
    renderer.resvg_parse_tree_from_data.argtypes = [ctypes.c_char_p, ctypes.c_size_t, ptr, ctypes.POINTER(ptr)]
    renderer.resvg_parse_tree_from_data.restype = ctypes.c_int
    renderer.resvg_tree_destroy.argtypes = [ptr]
    renderer.resvg_tree_destroy.restype = None
    renderer.resvg_get_image_size.argtypes = [ptr]
    renderer.resvg_get_image_size.restype = SvgSize
    renderer.resvg_render.argtypes = [ptr, SvgTransform, ctypes.c_uint32, ctypes.c_uint32, ptr]
    renderer.resvg_render.restype = None
    return renderer


def render_vector(svg, renderer_path):
    renderer = svg_renderer(renderer_path)
    data = ET.tostring(svg, encoding="utf-8")
    options = renderer.resvg_options_create()
    tree = ctypes.c_void_p()
    try:
        status = renderer.resvg_parse_tree_from_data(data, len(data), options, ctypes.byref(tree))
        if status:
            raise ValueError(f"Could not parse toolbar SVG (resvg error {status})")
        dimensions = renderer.resvg_get_image_size(tree)
        size = 96
        scale = size / max(dimensions.width, dimensions.height)
        x = (size - dimensions.width * scale) / 2
        y = (size - dimensions.height * scale) / 2
        pixels = ctypes.create_string_buffer(size * size * 4)
        renderer.resvg_render(tree, SvgTransform(scale, 0, 0, scale, x, y), size, size, pixels)
        return Image.frombytes("RGBa", (size, size), pixels.raw).convert("RGBA")
    finally:
        if tree:
            renderer.resvg_tree_destroy(tree)
        renderer.resvg_options_destroy(options)


def icon_image(svg, renderer_path):
    # Old RUI files wrap a PNG inside a single SVG image element.
    if len(svg) == 1 and svg[0].tag == f"{SVG}image":
        href = svg[0].get("href") or svg[0].get(f"{XLINK}href", "")
        if href.startswith("data:image/png;base64,"):
            return open_png(base64.b64decode(href.split(",", 1)[1]))
    return render_vector(svg, renderer_path)


def bindings(toolbar_root):
    result = {}
    legacy = [toolbar_root / "RUI" / f"RSTool_{locale}.rui" for locale in ("CN", "EN")]
    current = [toolbar_root / "RSTool.rui", toolbar_root / "RSTool.EN.rui"]
    files = current if any(rui.is_file() for rui in current) else legacy
    if not any(rui.is_file() for rui in files):
        raise FileNotFoundError(f"No RSTool toolbar files found below {toolbar_root}")
    for rui in files:
        if not rui.is_file():
            continue
        root = ET.parse(rui).getroot()
        macros = {m.get("guid"): m for m in root.find("macros")}
        icons = {i.get("guid"): i for i in root.find("icons")}
        for toolbar in root.find("tool_bars"):
            for button in toolbar.findall("tool_bar_item"):
                left = macros.get(button.findtext("left_macro_id"))
                # A right-click action uses the visible left-button icon, not an
                # unrelated bitmap on its macro. Preserve that actual UI mapping.
                icon = icons.get(left.get("bitmap_id")) if left is not None else None
                if icon is None or icon.find(f"light/{SVG}svg") is None:
                    continue
                for side in ("left", "right"):
                    macro = macros.get(button.findtext(f"{side}_macro_id"))
                    name = macro_command(macro)
                    if not name:
                        continue
                    candidate = {
                        "kind": "toolbar" if side == "left" else "toolbar-right",
                        "source": rui.relative_to(toolbar_root).as_posix(),
                        "iconGuid": icon.get("guid"),
                        "macroGuid": macro.get("guid"),
                        "buttonGuid": button.get("guid"),
                        "buttonCommand": macro_command(left),
                        "image": icon,
                    }
                    # Prefer a dedicated left button, then Chinese toolbar order.
                    key = name.lower()
                    previous = result.get(key)
                    if previous is None or (previous["kind"] == "toolbar-right" and side == "left"):
                        result[key] = candidate
    return result


def add_menu_bindings(result, module_root):
    overlay = module_root / "MenuOverlay/MenuOverlayCommandIcons.cs"
    catalog = module_root / "MainMenuDisplayCatalog.cs"
    if not overlay.is_file() or not catalog.is_file():
        return
    menu_commands = set(re.findall(
        r'\bCommand\(\s*"[^"]*",\s*"[^"]*",\s*"([A-Za-z]\w*)"\s*\)',
        catalog.read_text(encoding="utf-8"),
    ))
    aliases = re.findall(
        r'\["(rs\w+)"\]\s*=\s*"(rs\w+)"', overlay.read_text(encoding="utf-8")
    )
    for name, owner in aliases:
        binding = result.get(owner.lower())
        if name in menu_commands and name.lower() not in result and binding:
            result[name.lower()] = {**binding, "kind": "menu-shared"}


def open_png(data):
    with Image.open(io.BytesIO(data)) as original:
        return original.convert("RGBA")


def save_png(image, target):
    image.thumbnail((96, 96), Image.Resampling.LANCZOS)
    if target.is_file():
        with Image.open(target) as existing:
            if existing.size == image.size and existing.convert("RGBA").tobytes() == image.tobytes():
                return False
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target, format="PNG", optimize=True)
    return True


def gh_icon_source(name, detail, gh_root, generated_root):
    filename = Path(detail.get("icon") or re.sub(r"[^A-Za-z0-9_-]+", "-", name) + ".png").name
    original = ROOT / "docs" / (detail.get("icon") or f"assets/gh-icons/{filename}")
    candidates = [original]
    if gh_root:
        candidates.insert(0, gh_root / "icon" / filename)
    if generated_root:
        candidates.insert(0, generated_root / filename)
    return original, next((candidate for candidate in candidates if candidate.is_file()), None)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--toolbar-root", required=True, type=Path)
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--command", help="Update only one documented command, preserving other icons")
    parser.add_argument("--active-only", action="store_true", help="Preserve historical entries and sync Grasshopper only when an icon source is supplied")
    parser.add_argument("--resvg", type=Path, help="Override Rhino's resvg_rhino library path")
    parser.add_argument("--grasshopper-root", type=Path, help="RSTool.Grasshopper source directory")
    parser.add_argument("--rendered-grasshopper", type=Path, help="PNG exports from export_grasshopper_icons.ps1")
    args = parser.parse_args()
    source = json.loads((ROOT / "scripts/rstool/commands.json").read_text(encoding="utf-8"))
    found = bindings(args.toolbar_root)
    add_menu_bindings(found, args.toolbar_root.parent)
    manifest = {"commands": {}}
    retired = set()
    if args.active_only:
        versions = json.loads((ROOT / "scripts/rstool/command-versions.json").read_text(encoding="utf-8"))
        retired = {name for name, entry in versions["commands"].items() if entry["status"] in ("merged", "workflow", "unavailable")}
    if args.command or args.active_only:
        manifest = json.loads((ROOT / "scripts/rstool/command-icons.json").read_text(encoding="utf-8"))
    if args.command:
        if not any(item["name"] == args.command for item in source["data"]):
            parser.error(f"Unknown documented command: {args.command}")
    counts = {}
    unavailable = []
    shared = []
    changed_pngs = 0
    exported = set()
    for item in source["data"]:
        name = item["name"]
        if args.command and name != args.command:
            continue
        detail = source["details"][name]
        if args.active_only and name in retired:
            continue
        if args.active_only and detail.get("style") == "gh" and not (args.grasshopper_root or args.rendered_grasshopper):
            continue
        binding = found.get(name.lower())
        if detail.get("style") == "gh":
            snapshot, original = gh_icon_source(name, detail, args.grasshopper_root, args.rendered_grasshopper)
            if original:
                entry = {"kind": "grasshopper", "light": f"/command-icons/gh/{snapshot.name}"}
                if args.write:
                    artwork = open_png(original.read_bytes())
                    changed_pngs += save_png(artwork.copy(), snapshot)
                    changed_pngs += save_png(artwork, ROOT / "docs/public" / entry["light"].lstrip("/"))
            else:
                entry = {"kind": "unavailable"}
                unavailable.append(name)
        elif binding:
            entry = {key: value for key, value in binding.items() if key != "image"}
            for mode in ("light", "dark"):
                artwork = binding["image"].find(f"{mode}/{SVG}svg")
                if artwork is None:
                    continue
                # GUID filenames deduplicate actions sharing one toolbar button.
                entry[mode] = f"/command-icons/{mode}/{binding['iconGuid']}.png"
                if args.write and entry[mode] not in exported:
                    changed_pngs += save_png(icon_image(artwork, args.resvg), ROOT / "docs/public" / entry[mode].lstrip("/"))
                    exported.add(entry[mode])
            if entry["kind"] == "toolbar-right":
                shared.append({"command": name, "button": entry["buttonCommand"]})
        elif (toolbar_root_icon := args.toolbar_root / "icons" / f"{name}.png").is_file():
            # A dedicated source asset is not proof of an RUI button binding.
            entry = {
                "kind": "source",
                "source": f"icons/{name}.png",
                "light": f"/command-icons/light/{name}.png",
            }
            if args.write:
                changed_pngs += save_png(open_png(toolbar_root_icon.read_bytes()), ROOT / "docs/public" / entry["light"].lstrip("/"))
        else:
            # Do not invent associations for settings, logs, or retired commands.
            entry = {"kind": "unavailable"}
            unavailable.append(name)
        manifest["commands"][name] = entry
        counts[entry["kind"]] = counts.get(entry["kind"], 0) + 1

    if args.write:
        target = ROOT / "scripts/rstool/command-icons.json"
        contents = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
        if not target.is_file() or target.read_text(encoding="utf-8") != contents:
            target.write_text(contents, encoding="utf-8", newline="\n")
    print(json.dumps({"counts": counts, "rightClick": shared, "noIcon": unavailable, "changedPngs": changed_pngs}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
