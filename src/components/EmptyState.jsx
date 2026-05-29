import { useLanguage } from '../i18n/LanguageContext'
import { Leaf } from 'lucide-react'

export default function EmptyState({ title, description }) {
  const { t } = useLanguage()
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(26,107,60,0.08)' }}
      >
        <Leaf size={28} className="text-vv-green opacity-60" />
      </div>
      <h3
        className="text-xl font-semibold text-vv-text mb-2"
        style={{ fontFamily: '"DM Serif Display", Georgia, serif' }}
      >
        {title || t('empty.title')}
      </h3>
      <p className="text-vv-muted text-sm max-w-xs leading-relaxed">
        {description || t('empty.description')}
      </p>
    </div>
  )
}
