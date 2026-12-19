/**
 * 宿の写真。本物の写真が届くまでの見本として、AI で生成したイメージ写真を使っている（写真ライブラリと Figma の画像生成）。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import bath from './bath.webp'
import dining from './dining.webp'
import dinner from './dinner.webp'
import exterior from './exterior.webp'
import funamori from './funamori.webp'
import hero from './hero.webp'
import port from './port.webp'
import room6 from './room6.webp'
import room8 from './room8.webp'
import sunset from './sunset.webp'

type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（雲見の海と、海越しの富士山） */
  hero,
  /** 外観（アクセス・ご利用案内・お知らせのページの上） */
  exterior,
  /** コンセプトの2枚目・B案のトップ（石造りの貸切露天風呂。2026-12-16 に雲見の海から替えた。3案のトップが同じ写真にならないように） */
  welcome: bath,
  /** 館内施設のページの上（お食事処） */
  lounge: dining,
  /** 客室（広縁付きの8畳） */
  room1: room8,
  /** 客室（6畳） */
  room2: room6,
  /** お料理（舟盛り） */
  meal1: funamori,
  /** お料理（あわびのコースなど、和食のお膳） */
  meal2: dinner,
  /** 土地の恵み（雲見の漁港） */
  food: port,
  /** 周辺の景色（西伊豆の海の夕日） */
  spot1: sunset,
  /** 周辺観光のページの上・A案のトップ（西伊豆の海の夕日。2026-12-16 に雲見の海と富士山から替えた） */
  spot2: sunset,
  /** 温泉（石造りの貸切露天風呂） */
  bath1: bath,
}
