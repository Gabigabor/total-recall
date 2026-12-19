# Total Recall: processes and tools

How work moves through Total Recall: which tool is used when, and where a person decides. The
diagrams below are the source of the FigJam board
[Total Recall – docs](https://www.figma.com/board/waQ0ssisjr0pha7ZgBZOBi/docs): change a process
here first, then regenerate the board from these blocks (the Figma MCP's `generate_diagram`, with
the board's file key `waQ0ssisjr0pha7ZgBZOBi`, one call per diagram). GitHub renders them too.

Keep this file in step with the skills (`.claude/skills/`), the CI (`.github/workflows/ci.yml`),
`docs/component-docs.md` and the contract status rules in `docs/storybook-conventions.md`: when one
of those changes a step, a decision or a tool, change the diagram and the tool list here in the
same pull request. The diagram labels are in Hungarian, like the board.

## Tools

What Total Recall uses today, and what each one is for. The board shows the same list as a table
(section "Eszközök: mit használ a Total Recall", in Hungarian, left of the diagrams): when a tool
changes here, update that table too (a FigJam table, edited with `use_figma`).

### Code and build

| Tool | Version | Used for |
| --- | --- | --- |
| Git and GitHub | | The repository: the single source of truth. Every change is a branch and a pull request. |
| Node.js | 22 or later | Runs every script (tokens, contracts, icons, generators). |
| pnpm | 10 | Package manager and the workspace (`packages/*`, `apps/*`); `pnpm check` runs the checks. |
| TypeScript | 5.9 | Types for the components, tokens, icons and Storybook; `pnpm typecheck`. |
| React | 19 | The component library (`@total-recall/react`). |
| React Aria Components | 1.13 | The accessible base every component builds on (keyboard, focus, screen readers). |
| CSS Modules | | Component styles, using only `--tr-…` token variables. |
| Vite | 7 | Storybook's bundler. |
| Vitest (browser mode) and Playwright | 4 | Story tests through `@storybook/addon-vitest`: every story renders, its play function passes, addon-a11y finds no violation; `pnpm test-storybook`, headless Chromium. |

### Tokens, icons and type

| Tool | Version | Used for |
| --- | --- | --- |
| Token JSON (Total Recall format, DTCG-based) | | Every token, in `packages/tokens/src/total-recall.tokens.json`. Built into CSS, TypeScript and the zeroheight files by the repo's own scripts. |
| Remix Icon | 4.9.1 | The icon set behind the semantic names in `packages/icons/icons.json`. |
| Source Sans Pro (Fontsource) | 5 | The typeface in Storybook. |

### Checks and publishing

| Tool | Used for |
| --- | --- |
| Repo scripts (`pnpm check`) | Token build and taxonomy, contrast, contracts and `docs.md`, component CSS, icons. |
| GitHub Actions | CI on every pushed branch: the checks, generated files current, typecheck, story tests, Storybook build. |
| GitHub Pages | Storybook, published from `main` by the CI: https://gabigabor.github.io/total-recall |

### Preview and documentation

| Tool | Plan or version | Used for |
| --- | --- | --- |
| Storybook | 10 (addon-docs, addon-a11y) | Living docs for developers: every component, its stories, the Tokens and Contract tabs (the repo's own add-ons), the Foundation pages. |
| zeroheight | | Documentation for designers, product owners and stakeholders: https://total-recall.zeroheight.com. Pages are generated from the repo; the token set is imported from GitHub; stories are embedded from the GitHub Pages Storybook; images come from the Total Recall Docs Figma file. |

### Design

| Tool | Plan | Used for |
| --- | --- | --- |
| Figma: Total Recall | Professional | The component library, generated from code (variables, text styles, icons, component sets) and published. Written through the Plugin API only: no Variables REST API, no Code Connect on this plan. |
| Figma: Total Recall Docs | Professional | The documentation images for zeroheight, built from instances of the published library. |
| FigJam: Total Recall – docs | | The process diagrams in this file. |

### AI assistance

| Tool | Used for |
| --- | --- |
| Claude, with the repo's skills | `ds-new-component`, `ds-add-token`, `ds-sync-figma`, `ds-sync-zeroheight`, and `ds-component-cycle`, which runs the last two for one component from contract to pages (`.claude/skills/`): the steps below, run on request. |
| Figma MCP | Runs the Plugin API scripts in Figma, takes screenshots, builds FigJam diagrams. |
| zeroheight MCP | Reads and writes the zeroheight pages, lists design ids and tokens. Not used until 2027-01-01 (manual mode). |
| GitHub | Branches, pushes and pull requests (the `gh` CLI and the GitHub API). |

### Done by hand

Steps no tool can do from here, and who does them:

- Publish the Total Recall library in Figma, after `ds-sync-figma`.
- Sync the Total Recall Docs library in zeroheight, after the Docs frames change.
- Sync the Total Recall library in zeroheight, after its text styles change: the Typography page
  shows them live.
- Set the Cover page's background in zeroheight (Change cover), after the logo changes: a PNG of
  `docs/zeroheight/images/cover-background.svg`.
- Re-import the token set in zeroheight, after a token change is merged.
- Until 2027-01-01 (manual mode, `ds-sync-zeroheight`): build each new component page in zeroheight with
  Build with AI from `scripts/zeroheight/build-md.mjs`'s Markdown, then fill its intro, Storybook, Design,
  Rules images and Tokens blocks and the table settings by hand. The Zeroheight MCP isn't used until then.
- Review and merge pull requests; approve a new primitive or semantic token, a new icon name, a
  breaking change and a status change; design's review of a `docs.md`.

## 1. Overview: source, tools, outputs

Where everything comes from and where it goes. Code is the source; Storybook updates by itself,
the rest on request.

```mermaid
flowchart LR
    subgraph repo ["GitHub repo (az igazság forrása)"]
        tokens@{shape: doc, label: "Token JSON"}
        contract@{shape: doc, label: "Contract"}
        code@{shape: docs, label: "Komponens kód, CSS, storyk"}
        docsmd@{shape: doc, label: "docs.md szöveg"}
    end

    check{{"pnpm check és CI"}}
    pr{"PR merge?"}
    main[("main ág")]

    subgraph outputs ["Generált kimenetek"]
        storybook["Storybook a GitHub Pages-en"]
        figmaLib["Figma: Total Recall könyvtár"]
        figmaDocs["Figma: Total Recall Docs keretek"]
        zh["zeroheight dokumentáció"]
    end

    publish[/"Könyvtár publikálása Figmában"\]
    zhSync[/"Docs könyvtár szinkron zeroheightban"\]
    zhTokens[/"Token set import zeroheightban"\]

    tokens & contract & code & docsmd --> check
    check --> pr
    pr -->|"Igen"| main
    main ==>|"CI automatikusan"| storybook
    main -->|"ds-sync-figma"| figmaLib
    figmaLib --> publish
    publish -->|"figma-docs generátor"| figmaDocs
    figmaDocs --> zhSync
    zhSync -->|"ds-sync-zeroheight"| zh
    main -->|"ds-sync-zeroheight"| zh
    main -.->|"Token fájlok"| zhTokens
    zhTokens -.-> zh
    storybook -.->|"Beágyazott storyk"| zh

    classDef manual fill:#FFE0C2,stroke:#FF9E42
    classDef decision fill:#FFECBD,stroke:#FFC943
    classDef result fill:#CDF4D3,stroke:#66D575
    class publish,zhSync,zhTokens manual
    class pr decision
    class storybook,figmaLib,figmaDocs,zh result
    style repo fill:#C2E5FF,stroke:#3DADFF
    style outputs fill:#F5F5F5,stroke:#B3B3B3
```

## 2. New component: code (`ds-new-component`)

From agreeing the definition to the merge.

```mermaid
flowchart LR
    start(["Új komponens igény"])
    define{"Definíció egyeztetve?"}
    ask[/"Egyeztetés: kategória, anatómia, propok, állapotok, React Aria alap"\]

    tokenNeed{"Van hozzá token?"}
    tierAsk{"Új primitív vagy szemantikus token?"}
    addToken[["ds-add-token"]]
    iconNeed{"Hiányzó ikonnév?"}
    iconAsk[/"Jóváhagyás az új ikonnévhez"\]

    subgraph files ["Fájlok, ebben a sorrendben"]
        contract["Contract, státusz: alpha vagy beta"]
        tsx["React Aria komponens"]
        css["CSS Module, csak tokenekkel"]
        stories["Storyk és Docs oldal"]
    end

    check{{"pnpm check"}}
    ok{"Zöld?"}
    branch["Commit ágra, CI fut"]
    prAsk{"Nyissak PR-t?"}
    merge{"Review és merge?"}
    main[("main")]
    sb["Storybook frissül a GitHub Pages-en"]
    next(["Tovább: Figma és dokumentáció"])

    start --> define
    define -->|"Nem"| ask
    ask --> define
    define -->|"Igen"| tokenNeed
    tokenNeed -->|"Nincs"| tierAsk
    tierAsk -->|"Igen, jóváhagyással"| addToken
    tierAsk -->|"Nem, kategória token"| addToken
    addToken --> tokenNeed
    tokenNeed -->|"Van"| iconNeed
    iconNeed -->|"Igen"| iconAsk
    iconAsk --> contract
    iconNeed -->|"Nem"| contract
    contract --> tsx --> css --> stories
    stories --> check --> ok
    ok -->|"Nem, javítás"| contract
    ok -->|"Igen"| branch
    branch --> prAsk
    prAsk -->|"Igen"| merge
    merge -->|"Igen"| main
    main ==>|"CI automatikusan"| sb
    main --> next

    classDef manual fill:#FFE0C2,stroke:#FF9E42
    classDef decision fill:#FFECBD,stroke:#FFC943
    classDef result fill:#CDF4D3,stroke:#66D575
    class ask,iconAsk manual
    class define,tierAsk,iconNeed,prAsk,merge decision
    class sb result
    style files fill:#C2E5FF,stroke:#3DADFF
```

## 3. New component: Figma and documentation (`ds-sync-figma`, `ds-sync-zeroheight`)

Always from `main`.

```mermaid
flowchart LR
    start(["Merge után, a main ágról"])

    subgraph figma ["ds-sync-figma a Total Recall fájlba"]
        vars["Változók és szövegstílusok"]
        sets["Komponens set, helyben frissítve"]
        audit{"Audit hibátlan?"}
    end
    fixGen["Generátor javítása, PR"]
    publish[/"Könyvtár publikálása Figmában"\]

    hasDocs{"Van jóváhagyott docs.md?"}
    writeDocs["docs.md megírása"]
    review{"Design jóváhagyta?"}
    docsPr["PR és merge"]

    subgraph zh ["ds-sync-zeroheight, kérésre"]
        changed{"Változtak a képek?"}
        frames["Docs keretek a Total Recall Docs fájlban"]
        ids["Design azonosítók"]
        page["Oldal generálása a main commitból"]
        newPage{"Van már oldala?"}
        create["Új oldal létrehozása"]
        edit["Helyben frissítés, blokkonként"]
    end
    zhSync[/"Docs könyvtár szinkron zeroheightban"\]
    live(["Dokumentáció élesben"])

    start --> vars --> sets --> audit
    audit -->|"Nem"| fixGen
    fixGen --> vars
    audit -->|"Igen"| publish
    publish --> hasDocs
    hasDocs -->|"Nem"| writeDocs
    writeDocs --> review
    review -->|"Nem"| writeDocs
    review -->|"Igen"| docsPr
    docsPr --> changed
    hasDocs -->|"Igen"| changed
    changed -->|"Igen"| frames
    frames --> zhSync
    zhSync --> ids
    changed -->|"Nem"| page
    ids --> page
    page --> newPage
    newPage -->|"Nem"| create
    newPage -->|"Igen"| edit
    create & edit --> live

    classDef manual fill:#FFE0C2,stroke:#FF9E42
    classDef decision fill:#FFECBD,stroke:#FFC943
    classDef result fill:#CDF4D3,stroke:#66D575
    class publish,zhSync manual
    class audit,hasDocs,review,changed,newPage decision
    class live result
    style figma fill:#C2E5FF,stroke:#3DADFF
    style zh fill:#DCCCFF,stroke:#874FFF
```

## 4. Token change (`ds-add-token`)

Adding a token or changing one, and what updates after.

```mermaid
flowchart LR
    start(["Kell egy szín, méret vagy térköz"])
    exists{"Van már megfelelő token?"}
    reuse["Meglévő token használata"]
    rename{"Átnevezés vagy törlés?"}
    breaking[/"Jóváhagyás: törő változás"\]
    tier{"Melyik szint?"}
    askTier[/"Jóváhagyás: primitív, szemantikus vagy új kollekció"\]

    subgraph write ["Token írása a token JSON-ba"]
        value["Érték px-ben, a felette lévő szintre aliasolva"]
        meta["Scope, WEB kódszintaxis, leírás"]
        onColour["Színcsoport alapszíne változott: on-colours frissítés"]
    end

    check{{"pnpm check: build, taxonómia, kontraszt 4.5:1"}}
    ok{"Zöld?"}
    pr{"PR és merge?"}
    main[("main")]
    sb["Storybook token oldalak"]
    figmaVars["Figma változók: ds-sync-figma"]
    zhImport[/"Token set import zeroheightban"\]

    start --> exists
    exists -->|"Igen"| reuse
    exists -->|"Nem"| tier
    reuse -.-> rename
    rename -->|"Igen"| breaking
    breaking --> value
    tier -->|"Kategória token"| value
    tier -->|"Primitív vagy szemantikus"| askTier
    askTier --> value
    value --> meta --> onColour --> check
    check --> ok
    ok -->|"Nem"| value
    ok -->|"Igen"| pr
    pr -->|"Igen"| main
    main ==>|"CI automatikusan"| sb
    main --> figmaVars
    main -.-> zhImport

    classDef manual fill:#FFE0C2,stroke:#FF9E42
    classDef decision fill:#FFECBD,stroke:#FFC943
    classDef result fill:#CDF4D3,stroke:#66D575
    class breaking,askTier,zhImport manual
    class exists,rename,tier,pr decision
    class sb,figmaVars result
    style write fill:#C2E5FF,stroke:#3DADFF
```

## 5. Component status

Every step is a pull request; `pnpm check` checks the conditions it can (see "Status" in
`docs/storybook-conventions.md`).

```mermaid
stateDiagram-v2
    direction LR
    alpha: Alpha - készül, termékben nem használható
    beta: Beta - használható, a propok még változhatnak
    stable: Stable - lehet rá építeni
    deprecated: Deprecated - új munkában ne
    removed: Eltávolítva
    [*] --> alpha: új komponens
    [*] --> beta: kész contract, storyk, Figma
    alpha --> beta: PR, minden check zöld
    beta --> stable: PR, jóváhagyott docs.md és zeroheight oldal
    beta --> deprecated: PR, ok, utód, határidő
    stable --> deprecated: PR, ok, utód, határidő
    deprecated --> removed: a megadott határidő után
    removed --> [*]
```

## Legend

| Colour or line | Means |
| --- | --- |
| Yellow diamond | A decision: by a person or a check. |
| Orange | A step done by hand in another tool, or an approval. |
| Green | A result that is live. |
| Blue section | The GitHub repository. Purple section: zeroheight. |
| Thick arrow | Automatic (CI). |
| Dashed arrow | Later, or optional. |
