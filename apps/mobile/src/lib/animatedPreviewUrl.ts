import type { AnimationStyleKey } from '../components/AnimatedCardPreviewModal';

const ANIM_STYLE_TO_STUDIO_TPL: Record<AnimationStyleKey, string> = {
  mehrab_premium: 'mehrab-premium',
  alta_premium: 'alta-premium',
  shilmohor_premium: 'shilmohor-premium',
  shubho_bibaho_premium: 'shubho-bibaho-premium',
  mayurpankhi_premium: 'mayurpankhi-premium',
  shubhodristi_video: 'shubhodristi-video',
  shornomohol_video: 'shornomohol-video',
  porinoy_video: 'porinoy-video',
  kollyani_video: 'kollyani-video',
  mehfil_royal_video: 'mehfil-royal-video',
  pronoy_video: 'pronoy-video',
  patromohol_video: 'patromohol-video',
  patralekha_video: 'patralekha-video',
  engineer_blueprint: 'engineer-blueprint',
  nakshi_kantha_quilt: 'nakshi-kantha-quilt',
  potchitro_scroll: 'potchitro-scroll',
  curzon_hall_video: 'curzon-hall-video',
  shahi_mahal_palace: 'shahi-mahal-palace',
  jamdani_royal_scroll: 'jamdani-royal-scroll',
  mughal_jali_archway: 'mughal-jali-archway',
  royal_crimson_palace: 'royal-crimson-palace',
  crimson_tulip_olive: 'crimson-tulip-olive',
  crimson_satin_curtain: 'crimson-satin-curtain',
  paper_cut_gazebo: 'paper-cut-gazebo',
  bangla_illustrated: 'bangla-illustrated',
  rose_gold: 'rose-gold-mughal',
  ever_after: 'ever-after-burgundy',
  pearl_arch: 'pearl-arch-linen',
  botanical_curtain: 'botanical-curtain-olive',
  royal_lotus: 'royal-lotus-nikkah',
  dreamy_lavender: 'lavender-cloud',
  royal_emerald: 'royal-lotus-nikkah',
  marigold_holud: 'royal-lotus-nikkah',
  midnight_shimmer: 'lavender-cloud',
};

export interface AnimatedPreviewUrlParams {
  animStyle: AnimationStyleKey;
  groomName?: string;
  brideName?: string;
  eventTitle?: string;
  headerText?: string;
  parentsText?: string;
  dateText?: string;
  timeText?: string;
  venueText?: string;
  areaText?: string;
  mapsUrl?: string;
  groomPhotoUrl?: string;
  bridePhotoUrl?: string;
  lang?: 'bn' | 'en';
}

export function studioTemplateIdFor(animStyle: AnimationStyleKey): string {
  return ANIM_STYLE_TO_STUDIO_TPL[animStyle] ?? 'royal-lotus-nikkah';
}

export function buildAnimatedPreviewUrl(origin: string, params: AnimatedPreviewUrlParams): string {
  const base = origin.replace(/\/+$/, '');
  const query = buildQuery(params);
  return `${base}/preview?${query.toString()}`;
}

export function buildPublicShareUrl(origin: string, params: AnimatedPreviewUrlParams): string {
  const base = origin.replace(/\/+$/, '');
  const query = buildQuery(params);
  // Local dev guest-web serves the live viewer at /preview; GitHub Pages serves it at /.
  const path = base.includes('localhost') || base.includes('127.0.0.1') ? '/preview' : '/';
  return `${base}${path}?${query.toString()}`;
}

function buildQuery(params: AnimatedPreviewUrlParams): URLSearchParams {
  const query = new URLSearchParams();
  query.set('tpl', studioTemplateIdFor(params.animStyle));
  if (params.groomName?.trim()) query.set('groom', params.groomName.trim());
  if (params.brideName?.trim()) query.set('bride', params.brideName.trim());
  if (params.eventTitle?.trim()) query.set('title', params.eventTitle.trim());
  if (params.headerText?.trim()) query.set('header', params.headerText.trim());
  if (params.parentsText?.trim()) query.set('parents', params.parentsText.trim());
  if (params.dateText?.trim()) query.set('date', params.dateText.trim());
  if (params.timeText?.trim()) query.set('time', params.timeText.trim());
  if (params.venueText?.trim()) query.set('venue', params.venueText.trim());
  if (params.areaText?.trim()) query.set('area', params.areaText.trim());
  if (params.mapsUrl?.trim()) query.set('maps', params.mapsUrl.trim());
  if (params.groomPhotoUrl?.trim() && params.groomPhotoUrl.trim().length < 2000) {
    query.set('groomPhoto', params.groomPhotoUrl.trim());
  }
  if (params.bridePhotoUrl?.trim() && params.bridePhotoUrl.trim().length < 2000) {
    query.set('bridePhoto', params.bridePhotoUrl.trim());
  }
  if (params.lang) query.set('lang', params.lang);
  return query;
}
