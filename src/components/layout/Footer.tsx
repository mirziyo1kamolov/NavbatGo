import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Ticket } from 'lucide-react'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Ticket className="h-4 w-4" />
              </div>
              NAVBATGO
            </div>
            <p className="text-sm text-muted-foreground">{t('footer.slogan')}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t('nav.organizations')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/organizations" className="hover:text-foreground transition-colors">{t('nav.organizations')}</Link></li>
              <li><Link to="/book" className="hover:text-foreground transition-colors">{t('nav.getQueue')}</Link></li>
              <li><Link to="/my-queue" className="hover:text-foreground transition-colors">{t('nav.myQueue')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t('nav.help')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/how-it-works" className="hover:text-foreground transition-colors">{t('nav.howItWorks')}</Link></li>
              <li><Link to="/help" className="hover:text-foreground transition-colors">{t('nav.help')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy" className="hover:text-foreground transition-colors">{t('footer.privacy')}</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors">{t('footer.terms')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t text-center text-sm text-muted-foreground">
          © {year} NAVBATGO. {t('footer.rights')}.
        </div>
      </div>
    </footer>
  )
}
