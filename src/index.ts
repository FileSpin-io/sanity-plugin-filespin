// Sanity UI 4's own stylesheet. A v6 Studio loads it already; a v5 Studio ships
// Sanity UI 3 and does not, and without it UI 4 inputs draw over their field.
// Sanity's own plugins (e.g. Cloudinary) import it the same way.
import '@sanity/ui/styles.css'

export {filespin} from './plugin'
export type {FileSpinPluginConfig} from './config'
export type {FileSpinAssetValue} from './types'
export type {FileSpinAssetOptions} from './components/FileSpinInput'
export {FileSpinIcon} from './components/FileSpinIcon'
export {filespinImageUrl, filespinSrcSet, filespinVideoSources, filespinVideoUrl} from './url'
export type {CropAlign, FileSpinAssetRef, ImageUrlOptions, VideoSource} from './url'
