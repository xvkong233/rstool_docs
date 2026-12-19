/**
 * RsTool 双语文档发布校验：媒体、参数表、生成页漂移、翻译完整性与源文新鲜度。
 */
const crypto = require('node:crypto')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { normalizeIllustrations, sourceHash } = require('./i18n.cjs')
const { getCommandIcon, renderCommandIcon } = require('./command_icons.cjs')
const {
  versions,
  isLegacyCommand,
  isRegisteredCommand
} = require('./command_versions.cjs')

const repoRoot = path.resolve(__dirname, '../..')
const docsDir = path.join(repoRoot, 'docs')
const source = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'commands.json'), 'utf8')
)
const translationPath = path.join(__dirname, 'i18n/commands.en.json')
let failures = 0
const fail = (message) => {
  failures++
  console.log('FAIL', message)
}

// Version mappings drive both locales and navigation. Missing command entries
// must not silently appear as callable 2.0 tools after later data edits.
{
  const names = new Set(source.data.map((item) => item.name))
  const registered = versions.registeredCommands.map((name) =>
    name.toLowerCase()
  )
  if (new Set(registered).size !== registered.length)
    fail('2.0 注册快照包含重复入口')
  const hidden = new Set(versions.hiddenCommands)
  const components = Object.entries(versions.grasshopperComponents)
  const guids = new Set()
  for (const name of hidden) {
    if (!isRegisteredCommand(name) || names.has(name))
      fail(`内部命令分类异常: ${name}`)
  }
  for (const name of versions.registeredCommands) {
    if (
      !hidden.has(name) &&
      (!names.has(name) || source.details[name]?.style === 'gh')
    )
      fail(`缺少 Rhino 公开命令页: ${name}`)
  }
  for (const [name, component] of components) {
    const id = component.guid.toLowerCase()
    if (!names.has(name) || source.details[name]?.style !== 'gh')
      fail(`缺少组件页: ${name}`)
    if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/.test(id) || guids.has(id))
      fail(`GH 组件标识无效或重复: ${name}`)
    guids.add(id)
    if (getCommandIcon(name)?.kind !== 'grasshopper')
      fail(`GH 组件图标缺失: ${name}`)
  }
  for (const name of versions.addedEntries) {
    if (!names.has(name) || isLegacyCommand(name))
      fail(`新增入口不可用: ${name}`)
  }
  console.log(
    `ok Rhino 公开命令 ${registered.length - hidden.size} 项，隐藏回调 ${hidden.size} 项，GH 组件 ${guids.size} 项`
  )
  for (const [name, info] of Object.entries(versions.commands)) {
    if (!names.has(name)) fail(`2.0 状态存在孤儿命令: ${name}`)
    if (
      ![
        'merged',
        'workflow',
        'unavailable',
        'updated',
        'client',
        'alias'
      ].includes(info.status)
    )
      fail(`2.0 状态无效: ${name}`)
    if (!info.zh || !info.en || /[\u3400-\u9fff]/.test(info.en || ''))
      fail(`2.0 双语提示不完整: ${name}`)
    if (isLegacyCommand(name) && isRegisteredCommand(name))
      fail(`已注册入口被误标旧版: ${name}`)
    for (const target of info.replacements || []) {
      if (
        !names.has(target) ||
        !isRegisteredCommand(target) ||
        isLegacyCommand(target)
      )
        fail(`2.0 替代入口不可用: ${name} -> ${target}`)
    }
  }
  for (const item of source.data) {
    if (
      source.details[item.name]?.style === 'gh' &&
      !versions.grasshopperComponents[item.name]
    )
      fail(`组件未列入 GHA 清单: ${item.name}`)
    if (
      source.details[item.name]?.style !== 'gh' &&
      !isRegisteredCommand(item.name) &&
      !isLegacyCommand(item.name)
    )
      fail(`2.0 未注册入口缺少去向说明: ${item.name}`)
    if (!isLegacyCommand(item.name)) continue
    for (const prefix of ['commands', 'en/commands']) {
      const index = fs.readFileSync(
        path.join(docsDir, prefix, 'index.md'),
        'utf8'
      )
      if (index.includes(`](/${prefix}/${item.name})`))
        fail(`旧入口仍在主目录: ${item.name}`)
      const page = fs.readFileSync(
        path.join(docsDir, prefix, `${item.name}.md`),
        'utf8'
      )
      if (/\*\*(调用|Run)\*\*/.test(page))
        fail(`旧入口仍展示当前调用方式: ${item.name}`)
    }
  }
  console.log(
    `ok 2.0 入口映射与历史页隔离（${source.data.filter((item) => isLegacyCommand(item.name)).length} 个旧入口）`
  )
}

function walkMarkdown(directory) {
  const result = []
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      if (!['.vitepress', 'node_modules', 'dist'].includes(entry.name)) {
        result.push(...walkMarkdown(absolute))
      }
    } else if (entry.name.endsWith('.md')) {
      result.push(absolute)
    }
  }
  return result
}

const markdownFiles = walkMarkdown(docsDir)

// Icons are rendered as inline HTML, so validate the manifest and every image
// separately from the Markdown-only illustration checks below.
{
  const mappings = require('./command-icons.json').commands
  const names = new Set(source.data.map((item) => item.name))
  const counts = {}
  for (const name of Object.keys(mappings)) {
    if (!names.has(name)) fail(`孤儿图标映射: ${name}`)
  }
  for (const item of source.data) {
    const icon = mappings[item.name]
    if (!icon) {
      fail(`缺少图标映射: ${item.name}`)
      continue
    }
    counts[icon.kind] = (counts[icon.kind] || 0) + 1
    if (
      ![
        'toolbar',
        'toolbar-right',
        'menu-shared',
        'grasshopper',
        'source',
        'unavailable'
      ].includes(icon.kind)
    )
      fail(`图标类型无效: ${item.name}`)
    if (icon.kind === 'unavailable') {
      if (icon.light || icon.dark)
        fail(`无工具栏图标的命令不应配假图: ${item.name}`)
      continue
    }
    if (!icon.light) fail(`缺少浅色图标: ${item.name}`)
    for (const target of [icon.light, icon.dark].filter(Boolean)) {
      if (!/^\/command-icons\/(light|dark|gh)\/[\w-]+\.png$/.test(target)) {
        fail(`图标路径无效: ${item.name} -> ${target}`)
        continue
      }
      const absolute = path.join(docsDir, 'public', target)
      if (!fs.existsSync(absolute)) fail(`缺图标: ${item.name} -> ${target}`)
    }
    if (icon.kind.startsWith('toolbar') || icon.kind === 'menu-shared') {
      if (!icon.source || !icon.iconGuid || !icon.buttonGuid || !icon.macroGuid)
        fail(`图标来源记录不完整: ${item.name}`)
    }
    if (
      ['toolbar-right', 'menu-shared'].includes(icon.kind) &&
      !isLegacyCommand(item.name)
    ) {
      const button = source.data.find(
        (entry) =>
          entry.name.toLowerCase() === icon.buttonCommand?.toLowerCase()
      )
      if (
        !button ||
        getCommandIcon(button.name).light !== icon.light ||
        getCommandIcon(button.name).dark !== icon.dark
      )
        fail(`共享命令与按钮图标不一致: ${item.name}`)
    }
    if (icon.kind === 'source' && icon.source !== `icons/${item.name}.png`)
      fail(`专属图标来源记录无效: ${item.name}`)
    for (const locale of ['zh', 'en']) {
      const html = renderCommandIcon(item.name, { locale })
      if (locale === 'en' && /[\u3400-\u9fff]/.test(html))
        fail(`英文图标提示仍含中文: ${item.name}`)
    }
  }
  console.log(`ok 图标映射 ${names.size} 条: ${JSON.stringify(counts)}`)
}

// 1. 本地图片引用完整性。先尝试完整目标，以兼容未用尖括号包裹的空格路径。
{
  let references = 0
  for (const file of markdownFiles) {
    const markdown = fs.readFileSync(file, 'utf8')
    const pictures = [
      ...markdown.matchAll(/!\[[^\]]*\]\(([^)\r\n]+)\)/g),
      ...markdown.matchAll(/<img\s+src="([^"]+)"/g)
    ]
    for (const match of pictures) {
      let target = match[1].trim()
      if (target.startsWith('<') && target.endsWith('>'))
        target = target.slice(1, -1)
      if (/^(https?:|data:)/.test(target)) continue
      references++
      const resolveTarget = (value) =>
        value.startsWith('/')
          ? path.join(docsDir, 'public', value)
          : path.resolve(path.dirname(file), value)
      let absolute = resolveTarget(target)
      if (!fs.existsSync(absolute)) {
        const withoutTitle = target.replace(/\s+["'][^"']*["']$/, '')
        absolute = resolveTarget(withoutTitle)
      }
      if (!fs.existsSync(absolute)) {
        fail(
          `缺图 ${path.relative(repoRoot, file).split(path.sep).join('/')} -> ${target}`
        )
      }
    }
  }
  console.log(`ok 图片引用 ${references} 处全部存在`)
}

// 2. 中英文参数表列数一致。
{
  const colCount = (line) => {
    let count = 1
    for (let index = 0; index < line.length; index++) {
      if (line[index] === '\\' && line[index + 1] === '|') index++
      else if (line[index] === '|') count++
    }
    return count
  }
  let tables = 0
  for (const directory of [
    path.join(docsDir, 'commands'),
    path.join(docsDir, 'en/commands')
  ]) {
    if (!fs.existsSync(directory)) continue
    for (const file of fs
      .readdirSync(directory)
      .filter((name) => name.endsWith('.md'))) {
      const lines = fs
        .readFileSync(path.join(directory, file), 'utf8')
        .split('\n')
      for (let index = 0; index < lines.length; index++) {
        if (
          !/^\| (中文名|Display name|端口|Port|名称|Name) \|/.test(lines[index])
        )
          continue
        tables++
        const columns = colCount(lines[index])
        for (
          let row = index + 2;
          row < lines.length && lines[row].startsWith('|');
          row++
        ) {
          if (colCount(lines[row]) !== columns)
            fail(`表格错位 ${file}:${row + 1}`)
        }
      }
    }
  }
  console.log(`ok 参数表 ${tables} 张全部对齐`)
}

let translations = null
if (!fs.existsSync(translationPath)) {
  fail('缺少英文翻译数据 scripts/rstool/i18n/commands.en.json')
} else {
  translations = JSON.parse(fs.readFileSync(translationPath, 'utf8'))
}

// 3. 英文翻译集合、数组结构、必填内容及 sourceHash。
if (translations) {
  const categoryNames = new Set(
    source.data.map((item) => item.cat).filter(Boolean)
  )
  const subcategoryNames = new Set(
    source.data.map((item) => item.sub).filter(Boolean)
  )
  for (const name of categoryNames) {
    if (!translations.categories?.[name]) fail(`缺少英文分类翻译: ${name}`)
  }
  for (const name of subcategoryNames) {
    if (!translations.subcategories?.[name]) fail(`缺少英文子分类翻译: ${name}`)
  }

  const sourceNames = new Set(source.data.map((item) => item.name))
  const translatedNames = new Set(Object.keys(translations.commands || {}))
  for (const name of sourceNames) {
    const item = source.data.find((entry) => entry.name === name)
    const detail = source.details[name] || {}
    const translated = translations.commands?.[name]
    if (!translated) {
      fail(`缺少英文命令翻译: ${name}`)
      continue
    }
    if (translated.sourceHash !== sourceHash(item, detail)) {
      fail(`英文翻译已过期: ${name}`)
    }
    if (!translated.title) fail(`英文命令标题为空: ${name}`)
    if (item.desc && !translated.desc) fail(`英文命令简介为空: ${name}`)
    const translatedDetail = translated.detail || {}
    const pairs = [
      ['流程', detail.flow || [], translatedDetail.flow || []],
      ['参数', detail.params || [], translatedDetail.params || []],
      [
        '参数分组',
        detail.paramSections || [],
        translatedDetail.paramSections || []
      ],
      [
        '插图',
        normalizeIllustrations(detail),
        translatedDetail.illustrations || []
      ],
      ['视频', detail.videos || [], translatedDetail.videos || []]
    ]
    for (const [label, original, localized] of pairs) {
      if (original.length !== localized.length) {
        fail(
          `${name} 的${label}数量不一致: ${original.length} / ${localized.length}`
        )
      }
    }
    for (const [index, step] of (detail.flow || []).entries()) {
      if (step && !translatedDetail.flow?.[index])
        fail(`${name} 的流程 ${index + 1} 未翻译`)
    }
    for (const [index, param] of (detail.params || []).entries()) {
      const localized = translatedDetail.params?.[index] || {}
      for (const [sourceKey, targetKey] of [
        ['zh', 'label'],
        ['type', 'type'],
        ['def', 'def'],
        ['range', 'range'],
        ['note', 'note']
      ]) {
        if (param[sourceKey] && !localized[targetKey]) {
          fail(`${name} 的参数 ${index + 1}.${targetKey} 未翻译`)
        }
      }
    }
    for (const [index, section] of (detail.paramSections || []).entries()) {
      const localized = translatedDetail.paramSections?.[index] || {}
      for (const field of ['title', 'intro']) {
        if (section[field] && !localized[field])
          fail(`${name} 的参数分组 ${index + 1}.${field} 未翻译`)
      }
      const sourceParams = section.params || []
      const knownParams = new Set(
        (detail.params || []).map((param) => param.en)
      )
      for (const paramName of sourceParams) {
        if (!knownParams.has(paramName))
          fail(`${name} 的参数分组引用未知参数: ${paramName}`)
      }
    }
    for (const field of ['output', 'notes']) {
      if (detail[field] && !translatedDetail[field])
        fail(`${name} 的 ${field} 未翻译`)
    }
    for (const [index, illustration] of normalizeIllustrations(
      detail
    ).entries()) {
      const localized = translatedDetail.illustrations?.[index] || {}
      if (illustration.alt && !localized.alt)
        fail(`${name} 的插图 ${index + 1} alt 未翻译`)
      if (illustration.caption && !localized.caption) {
        fail(`${name} 的插图 ${index + 1} caption 未翻译`)
      }
    }
    for (const [index, video] of (detail.videos || []).entries()) {
      if (video.title && !translatedDetail.videos?.[index]?.title) {
        fail(`${name} 的视频 ${index + 1} title 未翻译`)
      }
    }
  }
  for (const name of translatedNames) {
    if (!sourceNames.has(name)) fail(`英文翻译存在孤儿命令: ${name}`)
  }

  const scanChinese = (value, location) => {
    if (typeof value === 'string' && /[\u3400-\u9fff]/.test(value)) {
      fail(`英文翻译仍含中文: ${location}`)
    } else if (Array.isArray(value)) {
      value.forEach((entry, index) =>
        scanChinese(entry, `${location}[${index}]`)
      )
    } else if (value && typeof value === 'object') {
      for (const [key, entry] of Object.entries(value)) {
        if (key !== 'sourceHash') scanChinese(entry, `${location}.${key}`)
      }
    }
  }
  scanChinese(translations, 'commands.en.json')
  console.log(`ok 英文翻译覆盖 ${translatedNames.size} 条命令，结构与源文一致`)
}

// 4. 手写英文页面必须与对应中文源页面同步更新。
{
  const pageMapPath = path.join(__dirname, 'i18n/pages.en.json')
  const pageMap = JSON.parse(fs.readFileSync(pageMapPath, 'utf8'))
  const clientGuides = require('./client-guides.json')
  const clientPages = ['index', ...clientGuides.map(({ slug }) => slug)]
  const clientCommands = new Set(
    clientGuides
      .filter((guide) => !guide.rhinoGuide)
      .flatMap((guide) => guide.commands)
  )
  const shots = new Set()
  const {
    clientRegions
  } = require('../../docs/.vitepress/theme/clientRegions.ts')
  const guides = new Set()
  for (const page of clientPages) {
    if (!pageMap[`docs/client/${page}.md`])
      fail(`客户端页面未登记双语摘要: ${page}`)
    const byLocale = ['zh', 'en'].map((locale) => {
      const relative = `${locale === 'zh' ? '' : 'en/'}client/${page}.md`
      const filename = path.join(docsDir, relative)
      if (!fs.existsSync(filename)) return []
      const tags =
        fs.readFileSync(filename, 'utf8').match(/<ClientShot\b[^>]*\/>/g) || []
      if (!tags.length) fail(`缺少客户端截图: ${relative}`)
      const files = tags.map((tag) => {
        const file = tag.match(/\bfile="([^"]+)"/)?.[1] || ''
        if (
          !/^[a-z0-9-]+\.(png|jpg|webp)$/.test(file) ||
          !fs.existsSync(path.join(docsDir, 'public/client-shots', file))
        )
          fail(`客户端截图文件缺失: ${relative} -> ${file}`)
        if (!/\balt="[^"]+"/.test(tag) || !/\bcaption="[^"]+"/.test(tag))
          fail(`客户端截图缺少替代文本或图注: ${relative} -> ${file}`)
        shots.add(file)
        return file.replace(new RegExp(`-${locale}(?=\\.)`), '')
      })
      const annotated = files
        .map((file) => file.replace(/\.[^.]+$/, ''))
        .filter((key) => clientRegions[key]?.length)
      if (!annotated.length) fail(`缺少可点击的界面介绍: ${relative}`)
      annotated.forEach((key) => guides.add(key))
      return files
    })
    if (byLocale[0].join() !== byLocale[1].join())
      fail(`客户端截图中英文不对应: ${page}`)
  }
  const {
    commandRegions,
    commandTabs
  } = require('../../docs/.vitepress/theme/commandRegions.ts')
  const panels = new Set()
  for (const { name } of source.data) {
    const zh = source.details[name]?.panel
    const en = translations?.commands[name]?.detail?.panel
    if (!zh && !en) {
      if (isRegisteredCommand(name) && !clientCommands.has(name))
        fail(`Rhino 命令缺少界面图解或操作示意: ${name}`)
      continue
    }
    const { clientShot, viewportShot } = source.details[name]
    if (!zh?.trim() || !en?.trim()) fail(`命令双语界面说明或标记缺失: ${name}`)
    if (clientShot) {
      if (
        !shots.has(clientShot) ||
        !clientRegions[path.parse(clientShot).name]?.length
      )
        fail(`命令引用的客户端图解不存在: ${name}`)
      continue
    }
    const tabs = commandTabs[name]
    if (tabs && (tabs[0]?.key !== name || tabs.some((t) => !t.en || !t.zh)))
      fail(`命令面板页签配置无效: ${name}`)
    for (const { key } of tabs || [{ key: name }]) {
      if (panels.has(key) || !commandRegions[key]?.length)
        fail(`命令图解重复或标记缺失: ${key}`)
      panels.add(key)
      if (viewportShot) {
        const image = path.join(docsDir, viewportShot)
        if (!fs.existsSync(image)) fail(`命令视口示例缺失: ${viewportShot}`)
        else if (fs.realpathSync.native(image) !== path.resolve(image))
          fail(`命令视口示例路径大小写不符: ${viewportShot}`)
        continue
      }
      for (const locale of ['zh', 'en']) {
        const file = `${key}-${locale}.png`
        if (!fs.existsSync(path.join(docsDir, 'public/command-shots', file)))
          fail(`命令截图缺失: ${file}`)
      }
    }
  }
  function checkRegions(regions, used, label) {
    let regionCount = 0
    for (const [key, areas] of Object.entries(regions)) {
      if (!used.has(key)) fail(`界面介绍没有对应截图: ${key}`)
      for (const [index, area] of areas.entries()) {
        regionCount++
        for (const lang of ['zh', 'en']) {
          const label = `${key} #${index + 1} (${lang})`
          if (area[lang]?.length !== 2 || !area[lang].every((s) => s.trim()))
            fail(`分区标题或说明缺失: ${label}`)
          const [x, y, w, h] =
            lang === 'en' && area.enBox ? area.enBox : area.box
          const [cx, cy] = area.pin ?? [x + w / 2, y + h / 2]
          if (!(
            x >= 0 &&
            y >= 0 &&
            w > 0 &&
            h > 0 &&
            x + w <= 100 &&
            y + h <= 100 &&
            cx >= x &&
            cy >= y &&
            cx <= x + w &&
            cy <= y + h
          ))
            fail(`分区或标记坐标越界: ${label}`)
        }
      }
    }
    console.log(
      `ok ${label}交互图解 ${used.size} 组，双语标记 ${regionCount} 个`
    )
  }
  checkRegions(clientRegions, guides, '客户端')
  checkRegions(commandRegions, panels, 'Rhino 命令')
  console.log(
    `ok 客户端双语页面 ${clientPages.length} 组，截图 ${shots.size} 张`
  )
  for (const [relative, expected] of Object.entries(pageMap)) {
    const absolute = path.join(repoRoot, relative)
    const actual = crypto
      .createHash('sha256')
      .update(fs.readFileSync(absolute))
      .digest('hex')
    if (actual !== expected) fail(`手写英文页面需要同步更新: ${relative}`)
    const englishPage = path.join(
      docsDir,
      'en',
      path.relative(docsDir, absolute)
    )
    if (!fs.existsSync(englishPage)) fail(`缺少对应英文页: ${relative}`)
  }
  console.log(`ok 手写英文页源摘要 ${Object.keys(pageMap).length} 项`)
}

// 5. 重新生成到临时目录并比较中英文文件集合与内容。
if (translations) {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'rstool-verify-'))
  const zhOutput = path.join(temporary, 'zh')
  const enOutput = path.join(temporary, 'en')
  const generated = spawnSync(
    process.execPath,
    [path.join(__dirname, 'generate_commands_pages.cjs'), 'all'],
    {
      cwd: repoRoot,
      env: {
        ...process.env,
        RSTOOL_ZH_OUT_DIR: zhOutput,
        RSTOOL_EN_OUT_DIR: enOutput
      },
      encoding: 'utf8'
    }
  )
  if (generated.status !== 0) {
    fail(`命令页生成失败: ${generated.stderr || generated.stdout}`)
  } else {
    for (const [locale, expectedDir, actualDir] of [
      ['中文', zhOutput, path.join(docsDir, 'commands')],
      ['英文', enOutput, path.join(docsDir, 'en/commands')]
    ]) {
      const expectedFiles = fs
        .readdirSync(expectedDir)
        .filter((name) => name.endsWith('.md'))
      const actualFiles = fs.existsSync(actualDir)
        ? fs.readdirSync(actualDir).filter((name) => name.endsWith('.md'))
        : []
      for (const file of expectedFiles) {
        if (!actualFiles.includes(file)) {
          fail(`${locale}数据有而页面无: ${file}`)
        } else if (
          fs.readFileSync(path.join(expectedDir, file), 'utf8') !==
          fs.readFileSync(path.join(actualDir, file), 'utf8')
        ) {
          fail(`${locale}页面与生成器输出不一致: ${file}`)
        }
      }
      for (const file of actualFiles) {
        if (!expectedFiles.includes(file)) fail(`${locale}页面孤儿: ${file}`)
      }
      console.log(`ok ${locale}生成页文件集合 ${expectedFiles.length} 页匹配`)
    }
  }
  fs.rmSync(temporary, { recursive: true, force: true })
}

// 6. 首页计数与源数据一致。
{
  const categoryCount = new Set(source.data.map((item) => item.cat || '未分类'))
    .size
  const home = fs.readFileSync(path.join(docsDir, 'index.md'), 'utf8')
  for (const match of home.matchAll(/(\d+)\s*条命令/g)) {
    if (+match[1] !== source.data.length) {
      fail(`首页「${match[1]} 条命令」≠ 数据 ${source.data.length}`)
    }
  }
  for (const match of home.matchAll(/(\d+)\s*大分类/g)) {
    if (+match[1] !== categoryCount) {
      fail(`首页「${match[1]} 大分类」≠ 数据 ${categoryCount}`)
    }
  }
  console.log(
    `ok 首页计数与数据一致（${source.data.length} 条命令 / ${categoryCount} 大分类）`
  )
}

console.log(failures ? `\n${failures} 处问题` : '\nALL PASS')
process.exit(failures ? 1 : 0)
