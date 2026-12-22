import { useTranslation } from 'react-i18next'
import { Search, Calendar, Ticket, Smartphone } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function HowItWorksPage() {
  const { t } = useTranslation()

  const steps = [
    { icon: Search, title: '1. Tashkilotni tanlang', desc: 'Katalogdan kerakli tashkilot va filialni toping.' },
    { icon: Calendar, title: '2. Vaqtni tanlang', desc: 'Qulay sana va soatni tanlang yoki jonli navbatga qo\'shiling.' },
    { icon: Ticket, title: '3. Navbat raqamini oling', desc: 'Ro\'yxatdan o\'tmasdan navbat oling va chipta yuklab oling.' },
    { icon: Smartphone, title: '4. Onlayn kuzating', desc: 'Navbatingizni real vaqtda kuzating va kelish vaqtini bilib turing.' },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-4">{t('nav.howItWorks')}</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
        NAVBATGO bilan navbat kutish oson va tejamkor.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {steps.map((s) => (
          <Card key={s.title} className="text-center">
            <CardContent className="pt-8 pb-6 space-y-4">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
