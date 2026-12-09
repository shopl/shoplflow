# @shoplflow/shopl-assets

## 0.12.60

### Patch Changes

- [#894](https://github.com/shopl/shoplflow/pull/894) [`febda4d5615819fdd922e7abf8b9f7a41375f005`](https://github.com/shopl/shoplflow/commit/febda4d5615819fdd922e7abf8b9f7a41375f005) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.59

### Patch Changes

- [#884](https://github.com/shopl/shoplflow/pull/884) [`6ada303681d5e80e7864503a306bc85b3c1e2461`](https://github.com/shopl/shoplflow/commit/6ada303681d5e80e7864503a306bc85b3c1e2461) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.58

### Patch Changes

- [#880](https://github.com/shopl/shoplflow/pull/880) [`468bf55de052fab7b9eaa5b815113c4799a01467`](https://github.com/shopl/shoplflow/commit/468bf55de052fab7b9eaa5b815113c4799a01467) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.57

### Patch Changes

- [#878](https://github.com/shopl/shoplflow/pull/878) [`4dc9e3cdbfb95f8dc7a60c676b47f0ad06097947`](https://github.com/shopl/shoplflow/commit/4dc9e3cdbfb95f8dc7a60c676b47f0ad06097947) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.56

### Patch Changes

- [#875](https://github.com/shopl/shoplflow/pull/875) [`f2c1a683cb8403eeafafdbdcb21111bf51635606`](https://github.com/shopl/shoplflow/commit/f2c1a683cb8403eeafafdbdcb21111bf51635606) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.55

### Patch Changes

- [#867](https://github.com/shopl/shoplflow/pull/867) [`ce183c1f12fce7456a2a2d4106645c102da590bb`](https://github.com/shopl/shoplflow/commit/ce183c1f12fce7456a2a2d4106645c102da590bb) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.54

### Patch Changes

- [#862](https://github.com/shopl/shoplflow/pull/862) [`0d0573eca3432225825b21f6a9fa0623b36fb01f`](https://github.com/shopl/shoplflow/commit/0d0573eca3432225825b21f6a9fa0623b36fb01f) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.53

### Patch Changes

- [#860](https://github.com/shopl/shoplflow/pull/860) [`4a81d168ab97a611456018254b5c7f833149c370`](https://github.com/shopl/shoplflow/commit/4a81d168ab97a611456018254b5c7f833149c370) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.52

### Patch Changes

- [#852](https://github.com/shopl/shoplflow/pull/852) [`9b4283195e58194e5fb1d852587e679c9b70fabf`](https://github.com/shopl/shoplflow/commit/9b4283195e58194e5fb1d852587e679c9b70fabf) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.51

### Patch Changes

- [#853](https://github.com/shopl/shoplflow/pull/853) [`39e11200607430baff81c77e8bc524694812a687`](https://github.com/shopl/shoplflow/commit/39e11200607430baff81c77e8bc524694812a687) Thanks [@Casper-Choi](https://github.com/Casper-Choi)! - caption2_400 토큰 추가

## 0.12.50

### Patch Changes

- [#849](https://github.com/shopl/shoplflow/pull/849) [`58c9074e9f1bbf0293a2d45256d4757413fe77a9`](https://github.com/shopl/shoplflow/commit/58c9074e9f1bbf0293a2d45256d4757413fe77a9) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.49

### Patch Changes

- [#842](https://github.com/shopl/shoplflow/pull/842) [`0eafcd9a7c030e591987038fd7724c32a85570ad`](https://github.com/shopl/shoplflow/commit/0eafcd9a7c030e591987038fd7724c32a85570ad) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.48

### Patch Changes

- [#839](https://github.com/shopl/shoplflow/pull/839) [`650bd15c725030d7e8d5477156bb1051fd876b06`](https://github.com/shopl/shoplflow/commit/650bd15c725030d7e8d5477156bb1051fd876b06) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.47

### Patch Changes

- [#836](https://github.com/shopl/shoplflow/pull/836) [`d59da41fa0da8f77a2a31effcd6d88806160147e`](https://github.com/shopl/shoplflow/commit/d59da41fa0da8f77a2a31effcd6d88806160147e) Thanks [@velo-kim](https://github.com/velo-kim)! - chore: TypeScript 6 (6.0.3) 마이그레이션 및 단일 버전 고정
  - 워크스페이스 전 패키지의 TypeScript 를 `6.0.3` 으로 통일 (pnpm-workspace.yaml `catalog:` 로 단일 소스 관리, `pnpm.overrides` 로 transitive 의존성까지 강제)
  - TS 7 제거 예정 옵션 정리: `baseUrl` 제거, `moduleResolution: node → bundler` (utils·shopl-assets 는 `module` 도 `esnext` 로 조정). 배포 번들 포맷(CJS/ESM)은 tsup 이 결정하므로 변화 없음
  - `target: es5` 는 배포물의 ES5 다운레벨(구형 브라우저 지원) 유지를 위해 존치하고, 이 옵션만 `ignoreDeprecations: "6.0"` 로 억제
  - CSS side-effect import 대응 `*.css` 모듈 선언 추가 (base·templates)
  - 소스/공개 API 변경 없음 (빌드 툴체인 변경)

## 0.12.46

### Patch Changes

- [#830](https://github.com/shopl/shoplflow/pull/830) [`8464a1e6d77889121c1b250a5a2b50bf194d8ed2`](https://github.com/shopl/shoplflow/commit/8464a1e6d77889121c1b250a5a2b50bf194d8ed2) Thanks [@velo-kim](https://github.com/velo-kim)! - update(shopl-assets): illustrations svg 추가

## 0.12.45

### Patch Changes

- [#826](https://github.com/shopl/shoplflow/pull/826) [`468e4becf03e35302516f1fbba7d57a55a757b51`](https://github.com/shopl/shoplflow/commit/468e4becf03e35302516f1fbba7d57a55a757b51) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.44

### Patch Changes

- [#817](https://github.com/shopl/shoplflow/pull/817) [`63c9438d354d4509f4140e67b52d3eee3d9bcfb6`](https://github.com/shopl/shoplflow/commit/63c9438d354d4509f4140e67b52d3eee3d9bcfb6) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.43

### Patch Changes

- [#792](https://github.com/shopl/shoplflow/pull/792) [`312275acc37fef7382930aebe85be56392cf65ad`](https://github.com/shopl/shoplflow/commit/312275acc37fef7382930aebe85be56392cf65ad) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.42

### Patch Changes

- [#787](https://github.com/shopl/shoplflow/pull/787) [`4af9d5e4110371fdb0f8b27af87db99991d9ec0c`](https://github.com/shopl/shoplflow/commit/4af9d5e4110371fdb0f8b27af87db99991d9ec0c) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.41

### Patch Changes

- [#784](https://github.com/shopl/shoplflow/pull/784) [`73aa61073f613bd880a7ebed76c6eaaa1cbbf858`](https://github.com/shopl/shoplflow/commit/73aa61073f613bd880a7ebed76c6eaaa1cbbf858) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.40

### Patch Changes

- [#780](https://github.com/shopl/shoplflow/pull/780) [`2bb89364defcfe60d2924c2bf46a539968dec125`](https://github.com/shopl/shoplflow/commit/2bb89364defcfe60d2924c2bf46a539968dec125) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.39

### Patch Changes

- [#768](https://github.com/shopl/shoplflow/pull/768) [`5ffcf3943ca26fa92ade65cc04e04824c6d48d72`](https://github.com/shopl/shoplflow/commit/5ffcf3943ca26fa92ade65cc04e04824c6d48d72) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.38

### Patch Changes

- [#743](https://github.com/shopl/shoplflow/pull/743) [`84cec035bf17408cec4d4f385f05d703d1fd44af`](https://github.com/shopl/shoplflow/commit/84cec035bf17408cec4d4f385f05d703d1fd44af) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.37

### Patch Changes

- [#727](https://github.com/shopl/shoplflow/pull/727) [`5d4066e3f396c470f9c133b61027ec347f7f28d7`](https://github.com/shopl/shoplflow/commit/5d4066e3f396c470f9c133b61027ec347f7f28d7) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#727](https://github.com/shopl/shoplflow/pull/727) [`137bc680096f56d2fb682d744fcde1d45eae3f4b`](https://github.com/shopl/shoplflow/commit/137bc680096f56d2fb682d744fcde1d45eae3f4b) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.36

### Patch Changes

- [#719](https://github.com/shopl/shoplflow/pull/719) [`d121c7ae2df2b79aaf069229603c35ed5e8af8fe`](https://github.com/shopl/shoplflow/commit/d121c7ae2df2b79aaf069229603c35ed5e8af8fe) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.35

### Patch Changes

- [#716](https://github.com/shopl/shoplflow/pull/716) [`47371a78b23a3969e256918c4fecd0740c84f524`](https://github.com/shopl/shoplflow/commit/47371a78b23a3969e256918c4fecd0740c84f524) Thanks [@velo-kim](https://github.com/velo-kim)! - update(base): Modal Top, Bottom의 높이 변경 ResizeObserver 추가

## 0.12.34

### Patch Changes

- [#712](https://github.com/shopl/shoplflow/pull/712) [`774c1ebe97137327c6f934c7f5cda02b165e147f`](https://github.com/shopl/shoplflow/commit/774c1ebe97137327c6f934c7f5cda02b165e147f) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.33

### Patch Changes

- [#703](https://github.com/shopl/shoplflow/pull/703) [`1ba93093adce83805ac6e9f2e5ef6f4f3eda17bf`](https://github.com/shopl/shoplflow/commit/1ba93093adce83805ac6e9f2e5ef6f4f3eda17bf) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.32

### Patch Changes

- [#693](https://github.com/shopl/shoplflow/pull/693) [`a33589892d1e9f8c93a3abcdb4ab4b0a76f72171`](https://github.com/shopl/shoplflow/commit/a33589892d1e9f8c93a3abcdb4ab4b0a76f72171) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.31

### Patch Changes

- [#691](https://github.com/shopl/shoplflow/pull/691) [`d7b6d3cabf5d4c3e2982fa3c81594ee71716f256`](https://github.com/shopl/shoplflow/commit/d7b6d3cabf5d4c3e2982fa3c81594ee71716f256) Thanks [@velo-kim](https://github.com/velo-kim)! - update(all packages): package.json

## 0.12.30

### Patch Changes

- [#689](https://github.com/shopl/shoplflow/pull/689) [`674de810bb9cf0e6a053d56f802d087928e74c02`](https://github.com/shopl/shoplflow/commit/674de810bb9cf0e6a053d56f802d087928e74c02) Thanks [@velo-kim](https://github.com/velo-kim)! - update(action): changeset-workflow.yml

## 0.12.29

### Patch Changes

- [#687](https://github.com/shopl/shoplflow/pull/687) [`650dbc57a16bfc5077d7c25ee492d884f3729d80`](https://github.com/shopl/shoplflow/commit/650dbc57a16bfc5077d7c25ee492d884f3729d80) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.28

### Patch Changes

- [#684](https://github.com/shopl/shoplflow/pull/684) [`a31e2fd6ca9e34d038588b5c3c562e0b0a635c06`](https://github.com/shopl/shoplflow/commit/a31e2fd6ca9e34d038588b5c3c562e0b0a635c06) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.27

### Patch Changes

- [#674](https://github.com/shopl/shoplflow/pull/674) [`e264c8bb8691f688a2b60af2ebd7a9d1d3771903`](https://github.com/shopl/shoplflow/commit/e264c8bb8691f688a2b60af2ebd7a9d1d3771903) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.26

### Patch Changes

- [#658](https://github.com/shopl/shoplflow/pull/658) [`22a75fc18f88ccd0780944652ce88619e24d30b0`](https://github.com/shopl/shoplflow/commit/22a75fc18f88ccd0780944652ce88619e24d30b0) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.25

### Patch Changes

- [#653](https://github.com/shopl/shoplflow/pull/653) [`3555b51e493172dea2f2bfac0b53e1ce1b3b9dad`](https://github.com/shopl/shoplflow/commit/3555b51e493172dea2f2bfac0b53e1ce1b3b9dad) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.24

### Patch Changes

- [#651](https://github.com/shopl/shoplflow/pull/651) [`46dae84c64136c437417684f8123943a7f9a3c38`](https://github.com/shopl/shoplflow/commit/46dae84c64136c437417684f8123943a7f9a3c38) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.23

### Patch Changes

- [#626](https://github.com/shopl/shoplflow/pull/626) [`bfc9b6c2310be6964c034ba3c549719531bc7970`](https://github.com/shopl/shoplflow/commit/bfc9b6c2310be6964c034ba3c549719531bc7970) Thanks [@github-actions](https://github.com/apps/github-actions)! - update: Icon 추가

## 0.12.22

### Patch Changes

- [#616](https://github.com/shopl/shoplflow/pull/616) [`d2709e7dcc3639a7ebd4221a1dcf35f386d645a0`](https://github.com/shopl/shoplflow/commit/d2709e7dcc3639a7ebd4221a1dcf35f386d645a0) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.21

### Patch Changes

- [#612](https://github.com/shopl/shoplflow/pull/612) [`db16621db4cbcdeff6d8bf15b617787a5e17be2c`](https://github.com/shopl/shoplflow/commit/db16621db4cbcdeff6d8bf15b617787a5e17be2c) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.20

### Patch Changes

- [#591](https://github.com/shopl/shoplflow/pull/591) [`366c5b20bdfa0de3a032fae33ead3b0a0edfb323`](https://github.com/shopl/shoplflow/commit/366c5b20bdfa0de3a032fae33ead3b0a0edfb323) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.19

### Patch Changes

- [#589](https://github.com/shopl/shoplflow/pull/589) [`dbd5832487fd014820458c89a61daa07868fea2b`](https://github.com/shopl/shoplflow/commit/dbd5832487fd014820458c89a61daa07868fea2b) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.18

### Patch Changes

- [#585](https://github.com/shopl/shoplflow/pull/585) [`c228c8c23f7c5ca889be41f18177f0e5cd911964`](https://github.com/shopl/shoplflow/commit/c228c8c23f7c5ca889be41f18177f0e5cd911964) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#585](https://github.com/shopl/shoplflow/pull/585) [`05b0514435a129a7356b40d578f5f45af9ce3f86`](https://github.com/shopl/shoplflow/commit/05b0514435a129a7356b40d578f5f45af9ce3f86) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.17

### Patch Changes

- [#581](https://github.com/shopl/shoplflow/pull/581) [`0256b7b833bf5149133e493b9e8acb41d46d590e`](https://github.com/shopl/shoplflow/commit/0256b7b833bf5149133e493b9e8acb41d46d590e) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#581](https://github.com/shopl/shoplflow/pull/581) [`fbd4da852f60d14ffba00db591f2515dcb103151`](https://github.com/shopl/shoplflow/commit/fbd4da852f60d14ffba00db591f2515dcb103151) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#581](https://github.com/shopl/shoplflow/pull/581) [`51bcf855696fd14776ecde8eebc1ca5c98ba5ef5`](https://github.com/shopl/shoplflow/commit/51bcf855696fd14776ecde8eebc1ca5c98ba5ef5) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.16

### Patch Changes

- [#577](https://github.com/shopl/shoplflow/pull/577) [`7adc20c3550d8c0329824f22e62aaf825c213fb7`](https://github.com/shopl/shoplflow/commit/7adc20c3550d8c0329824f22e62aaf825c213fb7) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#577](https://github.com/shopl/shoplflow/pull/577) [`522735a83c355079b9bfd5008ddebbd66ff59c4f`](https://github.com/shopl/shoplflow/commit/522735a83c355079b9bfd5008ddebbd66ff59c4f) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#577](https://github.com/shopl/shoplflow/pull/577) [`f1bd991f0a6eb63dce8771a2ead4b87b23275c52`](https://github.com/shopl/shoplflow/commit/f1bd991f0a6eb63dce8771a2ead4b87b23275c52) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#577](https://github.com/shopl/shoplflow/pull/577) [`073ca79ec1da562ed95ce1b3c210e8a1e0f2b6c3`](https://github.com/shopl/shoplflow/commit/073ca79ec1da562ed95ce1b3c210e8a1e0f2b6c3) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#577](https://github.com/shopl/shoplflow/pull/577) [`4c4139a8f9ae576cebdb282fc981c2c1a11ddde3`](https://github.com/shopl/shoplflow/commit/4c4139a8f9ae576cebdb282fc981c2c1a11ddde3) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#577](https://github.com/shopl/shoplflow/pull/577) [`d892d954675e4e4bbd675dee0becb37dbe9fa0d9`](https://github.com/shopl/shoplflow/commit/d892d954675e4e4bbd675dee0becb37dbe9fa0d9) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.15

### Patch Changes

- [#575](https://github.com/shopl/shoplflow/pull/575) [`cde570ad974fde56e68f51d1b47fabfce7630c7e`](https://github.com/shopl/shoplflow/commit/cde570ad974fde56e68f51d1b47fabfce7630c7e) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.14

### Patch Changes

- [#573](https://github.com/shopl/shoplflow/pull/573) [`3e1a3b6069cceeed68e4e51b9a3d523a709d7318`](https://github.com/shopl/shoplflow/commit/3e1a3b6069cceeed68e4e51b9a3d523a709d7318) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#573](https://github.com/shopl/shoplflow/pull/573) [`181dbe10abfa0613e2708310e9a7a9d7bed7dde0`](https://github.com/shopl/shoplflow/commit/181dbe10abfa0613e2708310e9a7a9d7bed7dde0) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.13

### Patch Changes

- [#571](https://github.com/shopl/shoplflow/pull/571) [`f0a5c021dd7304de119387a1076daab3f879f6e8`](https://github.com/shopl/shoplflow/commit/f0a5c021dd7304de119387a1076daab3f879f6e8) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#571](https://github.com/shopl/shoplflow/pull/571) [`63a032b47b1d0cd6d34e2557e2f2cef214df5484`](https://github.com/shopl/shoplflow/commit/63a032b47b1d0cd6d34e2557e2f2cef214df5484) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#571](https://github.com/shopl/shoplflow/pull/571) [`1a19b496dd67e9561753c161e31663406224283f`](https://github.com/shopl/shoplflow/commit/1a19b496dd67e9561753c161e31663406224283f) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#571](https://github.com/shopl/shoplflow/pull/571) [`57313b12065a96b50fd838682846be5ea609a5f6`](https://github.com/shopl/shoplflow/commit/57313b12065a96b50fd838682846be5ea609a5f6) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.12

### Patch Changes

- [#569](https://github.com/shopl/shoplflow/pull/569) [`6056613e326a2d30c17b29b381aa9b859c3ac6d4`](https://github.com/shopl/shoplflow/commit/6056613e326a2d30c17b29b381aa9b859c3ac6d4) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#569](https://github.com/shopl/shoplflow/pull/569) [`9ceeeffc667e2594ef6f4bf750fc0ac1a4d32ba8`](https://github.com/shopl/shoplflow/commit/9ceeeffc667e2594ef6f4bf750fc0ac1a4d32ba8) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.11

### Patch Changes

- [#567](https://github.com/shopl/shoplflow/pull/567) [`53dc6e08d4cd400542fbb0e01490f5ae9407e021`](https://github.com/shopl/shoplflow/commit/53dc6e08d4cd400542fbb0e01490f5ae9407e021) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#565](https://github.com/shopl/shoplflow/pull/565) [`7af6f959647af1e33358258055fef0d751f13889`](https://github.com/shopl/shoplflow/commit/7af6f959647af1e33358258055fef0d751f13889) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.10

### Patch Changes

- [#548](https://github.com/shopl/shoplflow/pull/548) [`9b94b8e81ed973b57b91b1d742c64e880f752173`](https://github.com/shopl/shoplflow/commit/9b94b8e81ed973b57b91b1d742c64e880f752173) Thanks [@velo-kim](https://github.com/velo-kim)! - update: Datepikckers/stepper/YearSelect 선택년도 focus 기능 추가

## 0.12.9

### Patch Changes

- [#543](https://github.com/shopl/shoplflow/pull/543) [`7d247a8f85738ddd7d264dbac1d9a31816d73317`](https://github.com/shopl/shoplflow/commit/7d247a8f85738ddd7d264dbac1d9a31816d73317) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.8

### Patch Changes

- [#537](https://github.com/shopl/shoplflow/pull/537) [`f7ad9e2bbf72cb51caf955289dc4b608bc6235c3`](https://github.com/shopl/shoplflow/commit/f7ad9e2bbf72cb51caf955289dc4b608bc6235c3) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#537](https://github.com/shopl/shoplflow/pull/537) [`8177164de42a09240eee6efc7806892051df0a3f`](https://github.com/shopl/shoplflow/commit/8177164de42a09240eee6efc7806892051df0a3f) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#537](https://github.com/shopl/shoplflow/pull/537) [`a1c74fd2926e4ed869509616a5e81a7601c1bb90`](https://github.com/shopl/shoplflow/commit/a1c74fd2926e4ed869509616a5e81a7601c1bb90) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.7

### Patch Changes

- [#535](https://github.com/shopl/shoplflow/pull/535) [`618d42c77a712346213ce81e3db95aae1e7d024b`](https://github.com/shopl/shoplflow/commit/618d42c77a712346213ce81e3db95aae1e7d024b) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.6

### Patch Changes

- [#533](https://github.com/shopl/shoplflow/pull/533) [`bc6a09688ba1b84caf0dd4ae5f1a54c45484eafa`](https://github.com/shopl/shoplflow/commit/bc6a09688ba1b84caf0dd4ae5f1a54c45484eafa) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

- [#533](https://github.com/shopl/shoplflow/pull/533) [`11132fbd7997c2e2f316015a524b1a90b372e96a`](https://github.com/shopl/shoplflow/commit/11132fbd7997c2e2f316015a524b1a90b372e96a) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.5

### Patch Changes

- [#531](https://github.com/shopl/shoplflow/pull/531) [`5ff3b3254f753b5aef4d377dc835d96acf5ba142`](https://github.com/shopl/shoplflow/commit/5ff3b3254f753b5aef4d377dc835d96acf5ba142) Thanks [@github-actions](https://github.com/apps/github-actions)! - icon 추가

## 0.12.4

### Patch Changes

- [#529](https://github.com/shopl/shoplflow/pull/529) [`4377d8665d8d98c474a58a18870d98bd45f02095`](https://github.com/shopl/shoplflow/commit/4377d8665d8d98c474a58a18870d98bd45f02095) Thanks [@ayaan0209](https://github.com/ayaan0209)! - workflow추가

## 0.12.3

### Patch Changes

- [#521](https://github.com/shopl/shoplflow/pull/521) [`b7d8f1fd2b0cc91bee9a7e13349c09663ec9581e`](https://github.com/shopl/shoplflow/commit/b7d8f1fd2b0cc91bee9a7e13349c09663ec9581e) Thanks [@shopl-kevin](https://github.com/shopl-kevin)! - funnel icon 추가 및 icon button iconSize 추가

## 0.12.2

### Patch Changes

- [#509](https://github.com/shopl/shoplflow/pull/509) [`3497f930d7f4cfe9e7ca458ea34895747dfc6dfb`](https://github.com/shopl/shoplflow/commit/3497f930d7f4cfe9e7ca458ea34895747dfc6dfb) Thanks [@velo-kim](https://github.com/velo-kim)! - update: Tree Component

## 0.12.1

### Patch Changes

- [#503](https://github.com/shopl/shoplflow/pull/503) [`9abe954307d136d61a34607626e318a76012bbd8`](https://github.com/shopl/shoplflow/commit/9abe954307d136d61a34607626e318a76012bbd8) Thanks [@velo-kim](https://github.com/velo-kim)! - update: Tree Component

## 0.12.0

### Minor Changes

- [#497](https://github.com/shopl/shoplflow/pull/497) [`f30b09fc1b8747e23efcdb376f11ef6888b8ed15`](https://github.com/shopl/shoplflow/commit/f30b09fc1b8747e23efcdb376f11ef6888b8ed15) Thanks [@dev-bomdong](https://github.com/dev-bomdong)! - Map icon 추가

## 0.11.5

### Patch Changes

- [#484](https://github.com/shopl/shoplflow/pull/484) [`82b7c5dbd421bace2eb5b6ae096d145e3f18bd17`](https://github.com/shopl/shoplflow/commit/82b7c5dbd421bace2eb5b6ae096d145e3f18bd17) Thanks [@velo-kim](https://github.com/velo-kim)! - ic-employee-xsmall 에셋 추가

## 0.11.4

### Patch Changes

- [#474](https://github.com/shopl/shoplflow/pull/474) [`f4d14ea21aa6733737ab1f7c573768b4d3281d2f`](https://github.com/shopl/shoplflow/commit/f4d14ea21aa6733737ab1f7c573768b4d3281d2f) Thanks [@shopl-kevin](https://github.com/shopl-kevin)! - help center 아이콘 변경

## 0.11.3

### Patch Changes

- [#470](https://github.com/shopl/shoplflow/pull/470) [`b566e65ef06aa879371577e24c0c2519c6009851`](https://github.com/shopl/shoplflow/commit/b566e65ef06aa879371577e24c0c2519c6009851) Thanks [@velo-kim](https://github.com/velo-kim)! - shopl-assets에 새로운 아이콘 추가

## 0.11.2

### Patch Changes

- [#467](https://github.com/shopl/shoplflow/pull/467) [`75c4f2557f5f867b6e1732e6145c82226966a200`](https://github.com/shopl/shoplflow/commit/75c4f2557f5f867b6e1732e6145c82226966a200) Thanks [@shopl-kevin](https://github.com/shopl-kevin)! - Icon Stroke 제거

## 0.11.1

### Patch Changes

- [#464](https://github.com/shopl/shoplflow/pull/464) [`a2ef812a490a5ad1f39524192aa383d275133392`](https://github.com/shopl/shoplflow/commit/a2ef812a490a5ad1f39524192aa383d275133392) Thanks [@shopl-kevin](https://github.com/shopl-kevin)! - Icon 추

## 0.11.0

### Minor Changes

- [#441](https://github.com/shopl/shoplflow/pull/441) [`40c82c94942591e9572edd9cc78d9a2018b3d3d8`](https://github.com/shopl/shoplflow/commit/40c82c94942591e9572edd9cc78d9a2018b3d3d8) Thanks [@dev-bomdong](https://github.com/dev-bomdong)! - Icon을 추가했어요

## 0.10.4

### Patch Changes

- [#433](https://github.com/shopl/shoplflow/pull/433) [`db277d134b5ba6e6c50a073c34506c6026f26646`](https://github.com/shopl/shoplflow/commit/db277d134b5ba6e6c50a073c34506c6026f26646) Thanks [@velo-kim](https://github.com/velo-kim)! - Storybook 버전을 8로 업데이트 했어요

## 0.10.3

### Patch Changes

- [#425](https://github.com/shopl/shoplflow/pull/425) [`63dcd6d`](https://github.com/shopl/shoplflow/commit/63dcd6db9d3a83e78252977a04ea0577e3a7ad35) Thanks [@velo-kim](https://github.com/velo-kim)! - ic-excel을 추가했어요

## 0.10.2

### Patch Changes

- [#415](https://github.com/shopl/shoplflow/pull/415) [`78efcd5`](https://github.com/shopl/shoplflow/commit/78efcd537ff1b0b5cd3864f33955e6d824b05626) Thanks [@ayaan0209](https://github.com/ayaan0209)! - shopl-assets에 GradientDoc 아이콘 추가

## 0.10.1

### Patch Changes

- [#398](https://github.com/shopl/shoplflow/pull/398) [`d75ac04`](https://github.com/shopl/shoplflow/commit/d75ac049833be602d6ab0e1b3b12b625ed5ef946) Thanks [@velo-kim](https://github.com/velo-kim)! - Fix: LineIcon의 Gtag를 제거했어요

## 0.10.0

### Minor Changes

- [#395](https://github.com/shopl/shoplflow/pull/395) [`ebd2b4d`](https://github.com/shopl/shoplflow/commit/ebd2b4dd4ae0899476a22c28d1742c65e6a0715b) Thanks [@velo-kim](https://github.com/velo-kim)! - HelpLine, AlertLine, AlertLine Icon을 추가했어요

## 0.9.1

### Patch Changes

- [#392](https://github.com/shopl/shoplflow/pull/392) [`fe09df3`](https://github.com/shopl/shoplflow/commit/fe09df3497cc0cece49cfe68a2d23ec3674072b5) Thanks [@ayaan0209](https://github.com/ayaan0209)! - 아이콘 추가

## 0.9.0

### Minor Changes

- [#387](https://github.com/shopl/shoplflow/pull/387) [`506ad81`](https://github.com/shopl/shoplflow/commit/506ad81fef2b3d11d845d6491c0d0661417af9f6) Thanks [@dev-bomdong](https://github.com/dev-bomdong)! - Pagination, Tag 스타일 수정 및 Icon 추가

## 0.8.1

### Patch Changes

- [#352](https://github.com/shopl/shoplflow/pull/352) [`d08f959`](https://github.com/shopl/shoplflow/commit/d08f959cefda105b3e3b7fd78d74d38062334282) Thanks [@velo-kim](https://github.com/velo-kim)! - ic-required를 변경했어요

## 0.8.0

### Minor Changes

- [#350](https://github.com/shopl/shoplflow/pull/350) [`4a688cc`](https://github.com/shopl/shoplflow/commit/4a688cc180d261c87110158a0c2e2dbaca0c7135) Thanks [@velo-kim](https://github.com/velo-kim)! - Add IcRequired Component

## 0.7.3

### Patch Changes

- [#345](https://github.com/shopl/shoplflow/pull/345) [`45f1724`](https://github.com/shopl/shoplflow/commit/45f1724f839eb21e2f4bd9996bfdc0adac3ef44d) Thanks [@shopl-dev](https://github.com/shopl-dev)! - Update: .npmrc

## 0.7.2

### Patch Changes

- [#315](https://github.com/shopl/shoplflow/pull/315) [`41020e7`](https://github.com/shopl/shoplflow/commit/41020e7452892ec6aa68fb685cfd4b179595db3f) Thanks [@velo-kim](https://github.com/velo-kim)! - update: ic-attachement.svg

## 0.7.1

### Patch Changes

- [#291](https://github.com/shopl/shoplflow/pull/291) [`0f76e0a`](https://github.com/shopl/shoplflow/commit/0f76e0a748fabe6347ff783762c2f100d0491e7d) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - update stamp, checkbox icon

## 0.7.0

### Minor Changes

- [#269](https://github.com/shopl/shoplflow/pull/269) [`47f17fa`](https://github.com/shopl/shoplflow/commit/47f17faab88d915fc9a8d38e6b346b7dc80f169c) Thanks [@dev-bomdong](https://github.com/dev-bomdong)! - add icons

## 0.6.0

### Minor Changes

- [#225](https://github.com/shopl/shoplflow/pull/225) [`3c1b8fc`](https://github.com/shopl/shoplflow/commit/3c1b8fcbddb74fe4c1485579097ed7f6f868c7ee) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - Icon 업데이트

## 0.5.1

### Patch Changes

- [#212](https://github.com/shopl/shoplflow/pull/212) [`424e76a`](https://github.com/shopl/shoplflow/commit/424e76a67dbced84eb3aabf22fca21a764ada203) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - 생성된 asset의 뷰박스가 누락된 문제 수정

## 0.5.0

### Minor Changes

- [#208](https://github.com/shopl/shoplflow/pull/208) [`a26e49e`](https://github.com/shopl/shoplflow/commit/a26e49ee2c0d06de40f6e5ad9d13819799a69d4d) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - 생성된 아이콘의 사이즈가 고정되는 문제 수정

## 0.4.0

### Minor Changes

- [#178](https://github.com/shopl/shoplflow/pull/178) [`afaef60`](https://github.com/shopl/shoplflow/commit/afaef602ffc6bdec0a5dc2c353923f60047f454a) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - 아이콘 업데이트
  - ic-close-small.svg
  - ic-edit-line.svg
  - ic-edit-solid.svg
  - ic-mention.svg
  - ic-paste.svg
  - ic-photo.svg
  - ic-reply.svg
  - ic-subtract.svg
  - ic-video.svg
  - ic-close-medium.svg
  - ic-comment.svg

## 0.3.3

### Patch Changes

- [#149](https://github.com/shopl/shoplflow/pull/149) [`4832c98`](https://github.com/shopl/shoplflow/commit/4832c985b740b19ec055db67aa3e27414bdf6887) Thanks [@velo-kim](https://github.com/velo-kim)! - ic-mother 아이콘 추가

## 0.3.2

### Patch Changes

- [#141](https://github.com/shopl/shoplflow/pull/141) [`ff15740`](https://github.com/shopl/shoplflow/commit/ff15740029d00a21391ecf16058876d3fcae92af) Thanks [@velo-kim](https://github.com/velo-kim)! - update assets, fix ChipButton style

## 0.3.1

### Patch Changes

- [#111](https://github.com/shopl/shoplflow/pull/111) [`668681a`](https://github.com/shopl/shoplflow/commit/668681afdc78faf45e9654df9f382b779726c964) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - icons 미 반영 부분 업데이트

## 0.3.0

### Minor Changes

- [#104](https://github.com/shopl/shoplflow/pull/104) [`bf54dae`](https://github.com/shopl/shoplflow/commit/bf54dae166f7cb58f974fe58e3edf4d71eb08f11) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - qrcode 아이콘 추가

## 0.2.0

### Minor Changes

- [#90](https://github.com/shopl/shoplflow/pull/90) [`961952b`](https://github.com/shopl/shoplflow/commit/961952b76f90d9112d246307a7502af92ead53ff) Thanks [@dev-bomdong](https://github.com/dev-bomdong)! - camera icon 추가

- [#90](https://github.com/shopl/shoplflow/pull/90) [`961952b`](https://github.com/shopl/shoplflow/commit/961952b76f90d9112d246307a7502af92ead53ff) Thanks [@dev-bomdong](https://github.com/dev-bomdong)! - camera icon 추가

## 0.1.0

### Minor Changes

- [#63](https://github.com/shopl/shoplflow/pull/63) [`0947c4e`](https://github.com/shopl/shoplflow/commit/0947c4e9464cf80a8233effc1cc9075204bb0b33) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - asset update

## 0.0.1

### Patch Changes

- [#50](https://github.com/shopl/shoplflow/pull/50) [`791da63`](https://github.com/shopl/shoplflow/commit/791da631a19479bfab11bbe716fe429458886c9a) Thanks [@Jason-Jeong-Dev](https://github.com/Jason-Jeong-Dev)! - typescript 버전 4.9로 변경
