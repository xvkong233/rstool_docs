/**
 * RsTool 中英文命令页面生成器。
 *
 * 中文内容来自 commands.json，英文内容来自 i18n/commands.en.json；一次运行
 * 同时生成 docs/commands 与 docs/en/commands，并保持两种语言的 slug 一致。
 */
const fs = require('node:fs')
const path = require('node:path')
const { localizeCommand } = require('./i18n.cjs')
const { renderCommandIcon, commandIconNote } = require('./command_icons.cjs')
const clientGuides = require('./client-guides.json')
const {
  versions,
  isLegacyCommand,
  versionNotice
} = require('./command_versions.cjs')

const SRC = path.join(__dirname, 'commands.json')
const EN_SRC = path.join(__dirname, 'i18n/commands.en.json')
const ZH_OUT_DIR =
  process.env.RSTOOL_ZH_OUT_DIR || path.join(__dirname, '../../docs/commands')
const EN_OUT_DIR =
  process.env.RSTOOL_EN_OUT_DIR ||
  path.join(__dirname, '../../docs/en/commands')

const requestedLocale = process.argv[2] || 'all'
if (!['all', 'zh', 'en'].includes(requestedLocale)) {
  throw new Error('用法：node generate_commands_pages.cjs [all|zh|en]')
}

const source = JSON.parse(fs.readFileSync(SRC, 'utf8'))
const translations =
  requestedLocale === 'zh' ? null : JSON.parse(fs.readFileSync(EN_SRC, 'utf8'))

const SLUG_SPECIAL = { 'Linked C#': 'linked-csharp' }
const slug = (name) =>
  SLUG_SPECIAL[name] ||
  (/[^A-Za-z0-9_-]/.test(name)
    ? name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
    : name)

const labels = {
  zh: {
    separator: '：',
    uncategorized: '未分类',
    module: '模块',
    back: '← 返回命令目录',
    icon: '图标',
    unavailable: '（暂无说明）',
    function: '功能',
    call: '调用',
    formCall: '打开设置窗口',
    propertiesCall: '进入对象属性编辑',
    cliCall: '命令行交互',
    callText: (name, type) => `在 Rhino 命令行输入 \`${name}\`（${type}）`,
    ghFlow: '使用步骤',
    cliFlow: '交互流程',
    parameters: '参数',
    parameterHeaders: ['中文名', '英文名', '类型', '默认值', '范围', '说明'],
    noGhParams: '输入和输出由脚本定义，具体端口以当前加载的脚本为准。',
    output: '输出',
    notes: '备注',
    videos: '教学视频',
    video: '视频',
    videoLink: '观看原视频及补充内容',
    indexTitle: 'Rhino 命令目录',
    iconGuide:
      '图标对应工具栏或菜单。共用按钮的命令在详情页注明右键操作。「—」表示没有对应图标，可输入命令名运行。',
    indexIntro: (count, duplicates) =>
      `按功能查找 RSTool 2.0 的 ${count} 个 Rhino 命令${duplicates}。点击命令名查看操作步骤和参数。`,
    duplicateNote: (names) =>
      `（${names.map((name) => `\`${name}\``).join('、')} 在多个分类重复列出）`,
    categoryHeading: (category, count) => `## ${category}（${count} 条）`,
    common: '（通用）',
    mediaNotice:
      '截图和视频可能显示中文界面；控件文字及位置可能随 Rhino 或 RSTool 版本变化。'
  },
  en: {
    separator: ': ',
    uncategorized: 'Uncategorized',
    module: 'Module',
    back: '← Back to command index',
    icon: 'Icon',
    unavailable: '(Description unavailable)',
    function: 'Function',
    call: 'Run',
    formCall: 'opens a settings window',
    propertiesCall: 'opens object properties for editing',
    cliCall: 'command-line interaction',
    callText: (name, type) =>
      `Enter \`${name}\` in the Rhino command line (${type}).`,
    ghFlow: 'Usage',
    cliFlow: 'Workflow',
    parameters: 'Parameters',
    parameterHeaders: [
      'Display name',
      'Parameter',
      'Type',
      'Default',
      'Range',
      'Description'
    ],
    noGhParams: 'The loaded script defines the input and output ports.',
    output: 'Output',
    notes: 'Notes',
    videos: 'Tutorial videos',
    video: 'Video',
    videoLink: 'Watch the original video and supplementary content',
    indexTitle: 'Rhino Command Index',
    iconGuide:
      'Icons match toolbar or menu entries. See each page for right-click actions. A dash means there is no corresponding icon. Run the command by name.',
    indexIntro: (count, duplicates) =>
      `Browse ${count} Rhino commands in RSTool 2.0 by category${duplicates}. Select a command for instructions and settings.`,
    duplicateNote: (names) =>
      ` (${names.map((name) => `\`${name}\``).join(', ')} appear in more than one category)`,
    categoryHeading: (category, count) => `## ${category} (${count})`,
    common: 'General',
    mediaNotice:
      'Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.'
  }
}

const escapePlaceholder = (text) => text.replace(/<([^>\r\n]+)>/g, '&lt;$1&gt;')

const esc = (value) => {
  const text = value == null ? '' : String(value)
  if (/^\s*\|.*\|\s*$/.test(text) && text.includes('|')) {
    return escapePlaceholder(text).replace(/\n+/g, ' ').trim()
  }
  return escapePlaceholder(text)
    .replace(/\|/g, '\\|')
    .replace(/\n+/g, ' ')
    .trim()
}

const escAttr = (value) =>
  value == null
    ? ''
    : String(value)
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')

const fixAsset = (src, locale) =>
  src
    ? src.replace(/^assets\//, locale === 'en' ? '../../assets/' : '../assets/')
    : src

function renderCommand(item, detail, locale) {
  const text = labels[locale]
  const name = item.name
  const displayName = item.zh || name
  const category = item.cat || text.uncategorized
  const subcategory = item.sub || ''
  const lines = []
  const legacy = isLegacyCommand(name)
  const en = locale === 'en'
  const gh = detail.style === 'gh'
  const outsideMenu = item.cat === (en ? 'Outside rsMenu' : '菜单外命令')
  const guide = clientGuides.find(({ commands }) => commands.includes(name))
  const guideLink = guide
    ? `[${guide.title[locale]}](${en ? '/en' : ''}/client/${guide.slug})`
    : ''
  lines.push(
    `# ${renderCommandIcon(name, { locale, context: 'heading' })} ${name !== displayName ? `${name} · ${displayName}` : name}${legacy ? (locale === 'en' ? ' (legacy entry)' : '（旧版入口）') : ''}`
  )
  lines.push('')
  lines.push(
    gh || legacy
      ? `> ${text.module}${text.separator}${category}${subcategory ? ` / ${subcategory}` : ''}`
      : outsideMenu
        ? en
          ? '> Run from the Rhino command line.'
          : '> 可直接在 Rhino 命令行输入。'
        : `> [rsMenu](./rsMenu) → **${category}** → ${displayName}`
  )
  lines.push('')
  lines.push(
    gh
      ? `[${en ? '← Grasshopper component index' : '← 返回 Grasshopper 组件目录'}](./grasshopper)`
      : `[${text.back}](${locale === 'en' ? '/en/commands/' : '/commands/'})`
  )
  lines.push('')

  if (guide && !guide.rhinoGuide && !legacy) {
    const iconNote = commandIconNote(name, locale)
    if (iconNote) lines.push(`> ${iconNote}`, '')
    lines.push(
      item.desc,
      '',
      name === 'rsModelingCompanionSettings'
        ? en
          ? 'Run `rsModelingCompanionSettings` in Rhino for companion settings. Use `rsModelingCompanion` to start a conversation. The image below shows the conversation workspace.'
          : '在 Rhino 输入 `rsModelingCompanionSettings` 进入陪伴设置。要发起对话，请用 `rsModelingCompanion`。下图展示的是对话工作区。'
        : guide.versionDependent
          ? en
            ? `Open the tool from **Creative Tools** in the RSTool client. If your Rhino plug-in version includes the shortcut, you can also run \`${name}\` in Rhino.`
            : `从 RSTool 客户端的 **创作工具** 打开。若所装 Rhino 插件版本包含这个快捷入口，也可以在 Rhino 输入 \`${name}\`。`
          : en
            ? `Run \`${name}\` in Rhino to open the same tool available under **Creative Tools** in the RSTool client.`
            : `在 Rhino 命令行输入 \`${name}\` 即可打开工具，也可以从 RSTool 客户端的 **创作工具** 进入。`,
      ''
    )
    const heading = guide.legacyHeading?.[locale]
    if (heading) lines.push(`## ${heading}`, '')
    for (const anchor of guide.legacyAnchors?.[locale] || []) {
      lines.push(`<span id="${escAttr(anchor)}"></span>`)
    }
    if (guide.legacyAnchors?.[locale]?.length) lines.push('')
    const file =
      guide.slug === 'model-library'
        ? 'model-library.png'
        : `${guide.slug}-${locale}.jpg`
    lines.push(
      `<ClientShot file="${file}" alt="${escAttr(guide.title[locale])}" caption="${en ? 'Select a number for details or click the image to enlarge it.' : '点数字查看对应区域的用法，点图片空白处放大。'}" />`,
      '',
      en
        ? `See ${guideLink} for the workflow and settings.`
        : `操作步骤和设置详见 ${guideLink}。`,
      ''
    )
    return lines.join('\n')
  }

  const notice = versionNotice(name, locale)
  if (notice) lines.push(notice)
  if (guideLink) {
    lines.push(
      detail.clientShot
        ? en
          ? `For project coordinates and additional data layers, see ${guideLink}.`
          : `项目基准和补下载图层的用法见${guideLink}。`
        : en
          ? `For asset downloads and library management, see ${guideLink}.`
          : `素材下载和库管理见 ${guideLink}。`,
      ''
    )
    for (const anchor of guide.legacyAnchors?.[locale] || []) {
      lines.push(`<span id="${escAttr(anchor)}"></span>`, '')
    }
  }
  if (legacy) {
    lines.push(
      locale === 'en'
        ? '::: details View the 1.x historical reference'
        : '::: details 查看 1.x 历史说明',
      ''
    )
    lines.push(
      locale === 'en'
        ? '> Icons, screenshots, parameters, and workflows in this section describe the old version.'
        : '> 本节的图标、截图、参数与操作流程均为旧版资料。',
      ''
    )
  }
  const iconNote = legacy ? '' : commandIconNote(name, locale)
  if (iconNote) {
    lines.push(`> ${iconNote}`)
    lines.push('')
  }

  const func =
    (detail.descriptionFirst && item.desc) ||
    detail.output ||
    detail.help ||
    item.desc ||
    text.unavailable
  lines.push(`**${text.function}**${text.separator}${esc(func)}`)
  lines.push('')

  const illustrations = Array.isArray(detail.illustrations)
    ? detail.illustrations
    : detail.illustration?.src
      ? [detail.illustration]
      : []
  const illustrationStart = lines.length
  for (const illustration of illustrations) {
    if (!illustration?.src) continue
    const alt = esc(illustration.alt || displayName || name)
    lines.push(`![${alt}](${fixAsset(esc(illustration.src), locale)})`)
    if (illustration.caption) lines.push(`*${esc(illustration.caption)}*`)
    lines.push('')
  }

  if (locale === 'en' && (illustrations.length || detail.videos?.length)) {
    lines.push(`> ${text.mediaNotice}`)
    lines.push('')
  }

  const examples = detail.examplesLast ? lines.splice(illustrationStart) : []
  if (detail.style !== 'gh' && !legacy) {
    const callType =
      name === 'rsMenu'
        ? en
          ? 'open the quick menu'
          : '打开快捷菜单'
        : detail.style === 'form'
          ? text.formCall
          : detail.style === 'properties'
            ? text.propertiesCall
            : text.cliCall
    lines.push(
      `**${text.call}**${text.separator}${text.callText(name, callType)}`
    )
    lines.push('')
  }

  const flowLabel = detail.style === 'gh' ? text.ghFlow : text.cliFlow
  if (detail.panel) {
    const viewport = detail.viewportShot
    const file = detail.clientShot || `${name}-${locale}.png`
    if (viewport) {
      lines.push(
        '<script setup>',
        `import viewportImage from '${fixAsset(viewport, locale)}'`,
        '</script>',
        ''
      )
    }
    const attrs = detail.clientShot ? '' : 'command '
    const image = viewport ? ':image-src="viewportImage" ' : ''
    lines.push(
      viewport?.endsWith('.svg')
        ? en
          ? '## Worked example'
          : '## 操作示意'
        : viewport?.endsWith('/result.png')
          ? en
            ? '## Before and after'
            : '## 效果对比'
          : viewport
            ? en
              ? '## Viewport example'
              : '## 视口示例'
            : en
              ? '## Panel guide'
              : '## 界面怎么用',
      '',
      detail.panel,
      '',
      `<ClientShot ${attrs}${image}file="${escAttr(file)}" alt="${escAttr(name + ' · ' + displayName)}" caption="${en ? 'Select a number for details or click the image to enlarge it.' : '点数字查看对应区域的用法，点图片空白处放大。'}" />`,
      ''
    )
  }
  if (Array.isArray(detail.flow) && detail.flow.length) {
    lines.push(
      detail.panel
        ? en
          ? '## Step by step'
          : '## 操作步骤'
        : `**${flowLabel}**${text.separator.trimEnd()}`
    )
    lines.push('')
    detail.flow.forEach((step, index) =>
      lines.push(`${index + 1}. ${esc(step)}`)
    )
    lines.push('')
  }

  if (examples.length) {
    lines.push(en ? '## Example output' : '## 效果示例', '', ...examples)
  }
  const parametersStart = lines.length
  const params = Array.isArray(detail.params) ? detail.params : []
  if (gh || params.length) {
    lines.push(
      gh
        ? en
          ? '## Input ports'
          : '## 输入端口'
        : detail.panel
          ? `## ${text.parameters}`
          : `**${text.parameters}**${text.separator.trimEnd()}`
    )
    lines.push('')
  }
  if (params.length) {
    const renderParameterTable = (entries) => {
      const headers = [...text.parameterHeaders]
      if (gh) {
        headers[0] = en ? 'Port' : '端口'
        headers[1] = en ? 'Nickname' : '简写'
      }
      lines.push(`| ${headers.join(' | ')} |`)
      lines.push('| --- | --- | --- | --- | --- | --- |')
      entries.forEach((param) =>
        lines.push(
          `| ${esc(param.zh)} | ${esc(param.en)} | ${esc(param.type)} | ${esc(param.def)} | ${esc(param.range)} | ${esc(param.note)} |`
        )
      )
      lines.push('')
    }
    const sections = Array.isArray(detail.paramSections)
      ? detail.paramSections
      : []
    if (sections.length) {
      const rendered = new Set()
      for (const section of sections) {
        const names = new Set(section.params || [])
        const entries = params.filter((param) => names.has(param.en))
        if (!entries.length && !section.intro) continue
        lines.push(`### ${esc(section.title)}`)
        lines.push('')
        if (section.image) {
          const url = fixAsset(section.image, locale)
          lines.push(
            `<img src="${escAttr(url)}" alt="${escAttr(section.title)}" width="300" loading="lazy" />`,
            ''
          )
        }
        if (section.intro) {
          lines.push(esc(section.intro))
          lines.push('')
        }
        entries.forEach((param) => rendered.add(param.en))
        if (entries.length) renderParameterTable(entries)
      }
      const remaining = params.filter((param) => !rendered.has(param.en))
      if (remaining.length) renderParameterTable(remaining)
    } else {
      renderParameterTable(params)
    }
  } else if (gh) {
    lines.push(`> ${text.noGhParams}`, '')
  }

  // Layout-only metadata is shared by both locales; other commands keep their order.
  const deferredParameters = detail.parametersLast
    ? lines.splice(parametersStart)
    : []

  if (detail.output && detail.output !== func) {
    lines.push(`**${text.output}**${text.separator}${esc(detail.output)}`)
    lines.push('')
  }

  const rawNotes = detail.notes
    ? String(detail.notes)
        .replace(/\\r\\n|\\n|\\r/g, '\n')
        .replace(/\s+$/, '')
    : ''
  if (rawNotes) {
    if (gh) {
      // Keep output tables and examples as Markdown sections, including links and code.
      lines.push(rawNotes.replace(/[ \t]+$/gm, ''), '')
    } else {
      const segments = rawNotes.split(/\n\n+/)
      const firstSegment = segments.shift()
      if (/^#{1,6}\s/.test(firstSegment)) {
        lines.push(`**${text.notes}**${text.separator.trimEnd()}`)
        lines.push('')
        lines.push(esc(firstSegment))
      } else {
        lines.push(`**${text.notes}**${text.separator}${esc(firstSegment)}`)
      }
      lines.push('')
      while (segments.length) {
        for (const line of segments.shift().split('\n')) lines.push(esc(line))
        lines.push('')
      }
    }
  }

  if (Array.isArray(detail.videos) && detail.videos.length) {
    lines.push(`**${text.videos}**${text.separator.trimEnd()}`)
    lines.push('')
    for (const video of detail.videos) {
      if (!video?.src) continue
      const title = video.title
        ? esc(video.title)
        : video.provider || text.video
      lines.push(
        `<iframe class="rstool-video" src="${escAttr(video.src)}" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="${escAttr(title)}"></iframe>`
      )
      if (video.title) lines.push(`*${esc(video.title)}*`)
      if (video.url) {
        lines.push('')
        lines.push(
          `<a href="${escAttr(video.url)}" target="_blank" rel="noopener noreferrer">${text.videoLink}</a>`
        )
      }
      lines.push('')
    }
  }

  lines.push(...deferredParameters)
  if (legacy) lines.push('', ':::', '')
  return lines.join('\n')
}

function groupByCategory(data) {
  const categories = []
  const indexes = {}
  for (const item of data) {
    const category = item.cat || 'Uncategorized'
    const subcategory = item.sub || ''
    if (indexes[category] === undefined) {
      indexes[category] = categories.length
      categories.push({ category, subOrder: [], bySub: {}, noSub: [] })
    }
    const group = categories[indexes[category]]
    if (subcategory) {
      if (!group.bySub[subcategory]) {
        group.bySub[subcategory] = []
        group.subOrder.push(subcategory)
      }
      group.bySub[subcategory].push(item)
    } else {
      group.noSub.push(item)
    }
  }
  return categories
}

const commandText = (item) =>
  item.zh && item.zh !== item.name ? `${item.name} · ${item.zh}` : item.name

function renderIndex(data, locale, gh = false) {
  data = data.filter(
    (item) =>
      !isLegacyCommand(item.name) &&
      (source.details[item.name].style === 'gh') === gh
  )
  const text = labels[locale]
  const categories = groupByCategory(data)
  const names = new Set(data.map((item) => item.name))
  const duplicates = [...names].filter(
    (name) => data.filter((item) => item.name === name).length > 1
  )
  const duplicateNote = duplicates.length ? text.duplicateNote(duplicates) : ''
  const prefix = locale === 'en' ? '/en/commands/' : '/commands/'
  const en = locale === 'en'
  const lines = gh
    ? [
        en ? '# Grasshopper Components' : '# Grasshopper 组件目录',
        '',
        en
          ? `Find these ${data.length} components under **RSTool** in Grasshopper. Open a component to see its icon, port names, nicknames and wiring instructions.`
          : `在 Grasshopper 的 **RSTool** 标签下可以找到这 ${data.length} 个组件。点击组件名可查看端口全名、简写和接线方法。`,
        '',
        en
          ? 'For loops, start with [Loop Start](./loop-start), [Loop End](./loop-end) and [Loop History](./loop-history). For animated meshes, pair [ABC Timeline](./abc-timeline) with [Export Mesh Alembic](./export-mesh-alembic).'
          : '需要循环计算时，先看 [Loop Start](./loop-start)、[Loop End](./loop-end) 和 [Loop History](./loop-history)。导出网格动画时，搭配使用 [ABC Timeline](./abc-timeline) 和 [Export Mesh Alembic](./export-mesh-alembic)。',
        '',
        en
          ? '[Install and connect](./installation/) · [Rhino commands](./) · [Upgrade to 2.0](./v2)'
          : '[安装与连接](./installation/) · [Rhino 命令](./) · [2.0 升级对照](./v2)',
        ''
      ]
    : [
        `# ${text.indexTitle}`,
        '',
        `> ${text.indexIntro(data.length, duplicateNote)}`,
        '',
        en
          ? 'Run [rsMenu](./rsMenu) in Rhino to browse the categories below in the same order. Commands absent from the menu are listed under **Outside rsMenu** at the end.'
          : '在 Rhino 里输入 [rsMenu](./rsMenu)，就能按下面的分类和顺序找命令。菜单里没有单独列出的入口，收在最后的 **菜单外命令** 中。',
        '',
        text.iconGuide,
        '',
        '<span id="grasshopper"></span>',
        '',
        en
          ? '[Grasshopper components](./grasshopper) · [Client tools](/en/client/) · [Upgrade to 2.0](./v2)'
          : '[Grasshopper 组件目录](./grasshopper) · [客户端工具](/client/) · [2.0 升级对照](./v2)',
        ''
      ]

  for (const group of categories) {
    const unique = new Set(
      [
        ...group.subOrder.flatMap((subcategory) => group.bySub[subcategory]),
        ...group.noSub
      ].map((item) => item.name)
    )
    if (!gh) {
      lines.push(text.categoryHeading(group.category, unique.size))
      lines.push('')
    }
    const writeItems = (items) => {
      for (const item of items) {
        const desc = item.desc ? ` — ${esc(item.desc)}` : ''
        lines.push(
          `- [${renderCommandIcon(item.name, { locale })} ${commandText(item)}](${prefix}${slug(item.name)})${desc}`
        )
      }
      lines.push('')
    }
    for (const subcategory of group.subOrder) {
      lines.push(
        gh
          ? text.categoryHeading(subcategory, group.bySub[subcategory].length)
          : `### ${subcategory}`
      )
      lines.push('')
      writeItems(group.bySub[subcategory])
    }
    if (group.noSub.length) {
      if (group.subOrder.length) lines.push(`### ${text.common}`, '')
      writeItems(group.noSub)
    }
  }
  return lines.join('\n')
}

function renderVersionGuide(data, locale) {
  const en = locale === 'en'
  const prefix = en ? '/en/commands/' : '/commands/'
  const link = (name) => `[\`${name}\`](${prefix}${slug(name)})`
  const additions = new Set(versions.addedEntries)
  const added = data.filter((item) => additions.has(item.name))
  const groups = groupByCategory(
    added.map((item) => ({
      ...item,
      cat: source.details[item.name].style === 'gh' ? 'Grasshopper' : item.cat,
      sub: ''
    }))
  )
  const additionsByGroup = groups.flatMap((group) => [
    `### ${group.category}`,
    '',
    ...group.noSub.map(
      (item) =>
        `- [${renderCommandIcon(item.name, { locale })} ${commandText(item)}](${prefix}${slug(item.name)})`
    ),
    ''
  ])
  const lines = [
    en ? '# RSTool 2.0: command changes' : '# RSTool 2.0：命令变化与对照',
    '',
    en
      ? `Reviewed against the 2.0 source on ${versions.reviewedAt}. Check what changed and look up older command names below. Availability varies by installed build.`
      : `按 ${versions.reviewedAt} 的 2.0 源码核对。升级后找不到旧命令，可以在这里查现在的入口。具体功能以所装版本为准。`,
    '',
    en
      ? '[Rhino commands](./) · [Grasshopper components](./grasshopper) · [Client tools](/en/client/)'
      : '[Rhino 命令](./) · [Grasshopper 组件](./grasshopper) · [客户端工具](/client/)',
    '',
    en ? '## What changed' : '## 先看这几个变化',
    '',
    en
      ? '- Walls, doors, windows, curtain walls, and elevators share 2D/3D panels. The double-flight and multi-flight stair panels also include their former 2D commands.\n- Select a parametric object and edit it in Properties. Some old editing commands have become Rhino actions or panel controls.\n- Libraries, studios, and several utility panels run in the RSTool client. Keep it running and signed in.\n- Old command names are not automatically aliases. Update custom toolbar macros and shortcuts to the current entry.'
      : '- 墙体、门窗、幕墙和电梯用同一套面板选择二维或三维；双跑、多跑楼梯也整合了原来的二维命令。\n- 参数对象选中后到属性面板继续修改，部分旧编辑命令改成了 Rhino 原生操作或面板按钮。\n- 资源库、工作室和部分工具面板放到了 RSTool 客户端里，使用时保持客户端运行并登录。\n- 旧命令名不会自动变成兼容别名。自己设置的工具栏宏和快捷键，需要改成现在的入口。',
    '',
    en
      ? '- [Mesh merging](./rsJoinMeshesByMaterials) groups by layer and material by default. [Curve cleanup](./rsCleanUpOverlappingCurves) previews replacements before applying.\n- [Send to CAD](./rsSendToCAD) shows the target instance and drawing. [WeChat Reminder](./rsWeChatSend) leaves sending to you.\n- In Grasshopper, [ObjectsExport](./ObjectsExport) runs when its switch goes from off to on. [DeletePlaceholder](./DeletePlaceholder) requires a selection and confirmation.'
      : '- [网格合并](./rsJoinMeshesByMaterials)默认按同层同材质分组，[清理重叠曲线](./rsCleanUpOverlappingCurves)会先预览要删和要重建的线。\n- [发送到 CAD](./rsSendToCAD)可核对目标实例与图纸。[微信发送提醒](./rsWeChatSend)到时提醒，由你核对后发送。\n- GH 的 [ObjectsExport](./ObjectsExport) 要把开关从关切到开才会导出。[DeletePlaceholder](./DeletePlaceholder) 先选中占位组件，确认后再移除。',
    '',
    en ? '## New in the reference' : '## 本次补充的命令与组件',
    '',
    ...additionsByGroup,
    en ? '## Unified panels and current entries' : '## 统一面板与现用入口',
    '',
    en ? '| Entry | What to use in 2.0 |' : '| 入口 | 2.0 怎么用 |',
    '| --- | --- |'
  ]
  for (const item of data) {
    const info = versions.commands[item.name]
    if (!info || isLegacyCommand(item.name)) continue
    const guide = clientGuides.find(({ commands }) =>
      commands.includes(item.name)
    )
    const guideLink = guide
      ? ` [${guide.title[locale]}](${en ? '/en' : ''}/client/${guide.slug})`
      : ''
    lines.push(`| ${link(item.name)} | ${esc(info[locale])}${guideLink} |`)
  }
  for (const [status, zh, english] of [
    ['merged', '旧命令现在用哪个', 'Replacement commands'],
    ['workflow', '改成原生操作或面板设置', 'Rhino actions and panel settings'],
    [
      'unavailable',
      '当前未保留的旧入口',
      'Legacy entries not currently registered'
    ]
  ]) {
    lines.push(
      '',
      `## ${en ? english : zh}`,
      '',
      en
        ? '| Old entry (historical page) | Current entry / action |'
        : '| 旧入口（点击查看历史页） | 现用入口 / 操作 |',
      '| --- | --- |'
    )
    for (const item of data) {
      const info = versions.commands[item.name]
      if (info?.status !== status) continue
      const target = info.replacements.map(link).join(en ? ', ' : '、')
      lines.push(
        `| ${link(item.name)} | ${target ? target + ' — ' : ''}${esc(info[locale])} |`
      )
    }
  }
  lines.push(
    '',
    en ? '## Screenshots, videos, and older files' : '## 截图、视频与旧文件',
    '',
    en
      ? 'Some screenshots and tutorials show 1.x panels. Follow the 2.0 entry and text on the page when labels differ. Merged command names do not mean that every old document object is converted automatically.'
      : '部分截图和视频仍来自 1.x，按钮文字和界面可能不同；遇到差异，先按页面中的 2.0 入口和文字说明操作。命令入口合并，也不代表旧文件中的所有对象都会自动变成新的参数对象。',
    '',
    `[${en ? 'Installation and startup' : '安装与启动说明'}](${prefix}installation/) · [${en ? 'Command index' : '返回命令总目录'}](${prefix})`,
    ''
  )
  return lines.join('\n')
}

// Avoid invalidating every page in the dev server's search index on a small edit.
function writeChanged(file, content) {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return
  fs.writeFileSync(file, content, 'utf8')
}

function generate(locale) {
  const outputDir = locale === 'en' ? EN_OUT_DIR : ZH_OUT_DIR
  fs.mkdirSync(outputDir, { recursive: true })
  const localized = source.data.map((item) => {
    const detail = source.details[item.name] || {}
    return locale === 'en'
      ? localizeCommand(item, detail, translations)
      : { item, detail }
  })

  for (const { item, detail } of localized) {
    writeChanged(
      path.join(outputDir, `${slug(item.name)}.md`),
      renderCommand(item, detail, locale)
    )
  }
  writeChanged(
    path.join(outputDir, 'index.md'),
    renderIndex(
      localized.map(({ item }) => item),
      locale
    )
  )
  writeChanged(
    path.join(outputDir, 'grasshopper.md'),
    renderIndex(
      localized.map(({ item }) => item),
      locale,
      true
    )
  )
  writeChanged(
    path.join(outputDir, 'v2.md'),
    renderVersionGuide(
      localized.map(({ item }) => item),
      locale
    )
  )
  console.log(
    `Generated ${localized.length} ${locale} command pages -> ${outputDir}`
  )
}

if (requestedLocale === 'all' || requestedLocale === 'zh') generate('zh')
if (requestedLocale === 'all' || requestedLocale === 'en') generate('en')
