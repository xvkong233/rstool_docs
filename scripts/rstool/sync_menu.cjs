// node scripts/rstool/sync_menu.cjs <RSTool repository> [--check]
// Keep hand-written descriptions, workflows, legacy URLs and GH components intact.
const fs = require('node:fs')
const path = require('node:path')
const { sourceHash, localizeCommand } = require('./i18n.cjs')
const { versions, isLegacyCommand } = require('./command_versions.cjs')
const source = require('./commands.json')
const en = require('./i18n/commands.en.json')
const root = process.argv[2]
if (!root) throw new Error('请指定包含 src 的 RSTool 源码根目录')
const read = (file) =>
  fs.readFileSync(
    path.join(root, 'src/RSTool.Modules.CommandWorkspace', file + '.cs'),
    'utf8'
  )
const overlay = (file) => read('MenuOverlay/MenuOverlay' + file)
const categories = new Map()
for (const [, key, zh, english] of overlay('Text').matchAll(
  /\["([^"]+)"\]\s*=\s*new CategoryDisplayName\("([^"]+)",\s*"([^"]+)"\)/g
)) {
  categories.set(key, [zh, english])
}
const names = new Map()
for (const [, zh, english, name] of read('MainMenuDisplayCatalog').matchAll(
  /Command\("([^"]+)",\s*"([^"]+)",\s*"([^"]+)"\)/g
)) {
  names.set(name.toLowerCase(), [zh, english])
}
const catalog = overlay('DisplayNameCatalog')
for (const [, name, zh, english] of catalog.matchAll(
  /\["([^"]+)"\]\s*=\s*new MenuOverlayDisplayName\("([^"]+)",\s*"([^"]+)"\)/g
)) {
  names.set(name.toLowerCase(), [zh, english])
}
for (const [, key, zh, english] of catalog.matchAll(
  /MenuOverlayDisplayName (\w+)\s*=\s*new\("([^"]+)",\s*"([^"]+)"\)/g
)) {
  for (const [, name, ref] of catalog.matchAll(/\["([^"]+)"\]\s*=\s*(\w+),/g)) {
    if (ref === key) names.set(name.toLowerCase(), [zh, english])
  }
}
const registered = new Set(
  versions.registeredCommands.filter(
    (name) => !versions.hiddenCommands.includes(name)
  )
)
const remaining = new Map()
const preserved = []
for (const item of source.data) {
  if (isLegacyCommand(item.name) || source.details[item.name].style === 'gh')
    preserved.push(item)
  else {
    if (!registered.has(item.name))
      throw new Error('需先核对命令注册表 ' + item.name)
    localizeCommand(item, source.details[item.name], en)
    remaining.set(item.name.toLowerCase(), item)
  }
}
if (remaining.size !== registered.size) throw new Error('公开命令数不符')
const before = JSON.stringify([source.data, en])
const ordered = new Map()
const config = overlay('Configuration')
const entries = [
  ...config.matchAll(
    /new MenuOverlayConfigurationEntry\("([^"]+)",\s*"([^"]+)"\)/g
  )
]
if (
  !entries.length ||
  entries.length !==
    config.match(/new MenuOverlayConfigurationEntry\s*\(/g).length
)
  throw new Error('请检查菜单配置格式')
for (const [, key, command] of entries) {
  const id = command.toLowerCase()
  if (['rsmenu', 'rstoolactivatelicense'].includes(id)) continue
  const item = remaining.get(id)
  if (!item || !categories.has(key) || !names.has(id))
    throw new Error('请核对菜单入口和双语名称 ' + command)
  const [cat, category] = categories.get(key)
  const [title, english] = names.get(id)
  en.categories[cat] = category
  item.cat = cat
  item.sub = ''
  item.zh = title
  en.commands[item.name].title = english
  if (!ordered.has(cat)) ordered.set(cat, [])
  ordered.get(cat).push(item)
  remaining.delete(id)
}
const extra = [...remaining.values()].sort((a, b) =>
  a.name.localeCompare(b.name, 'en')
)
for (const item of extra) {
  item.cat = '菜单外命令'
  item.sub = ''
}
en.categories['菜单外命令'] = 'Outside rsMenu'
const updated = [...[...ordered.values()].flat(), ...extra]
for (const item of updated)
  en.commands[item.name].sourceHash = sourceHash(
    item,
    source.details[item.name]
  )
source.data = [...updated, ...preserved]
console.log(
  'rsMenu',
  ordered.size,
  '组',
  updated.length - extra.length,
  '项，菜单外',
  extra.length,
  '项'
)
if (before !== JSON.stringify([source.data, en])) {
  if (process.argv.includes('--check'))
    throw new Error('命令目录与 rsMenu 不一致')
  fs.writeFileSync(
    path.join(__dirname, 'commands.json'),
    JSON.stringify(source, null, 1) + '\n'
  )
  fs.writeFileSync(
    path.join(__dirname, 'i18n/commands.en.json'),
    JSON.stringify(en, null, 2) + '\n'
  )
}
