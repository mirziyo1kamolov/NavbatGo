import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function HelpPage() {
  const { t } = useTranslation()

  const faqs = [
    { q: 'Ro\'yxatdan o\'tish shartmi?', a: 'Yo\'q. Navbat olish va kuzatish uchun hisob yaratish shart emas.' },
    { q: 'Navbatni qanday bekor qilaman?', a: 'Tracking sahifasidan yoki chiptadagi havola orqali bekor qilishingiz mumkin.' },
    { q: 'QR kod nima uchun?', a: 'Filialga kelganda check-in uchun ishlatiladi. Shaxsiy ma\'lumotlar QR ichida saqlanmaydi.' },
    { q: 'Kutish vaqti aniqmi?', a: 'Taxminiy hisoblanadi. Real navbat holatiga qarab o\'zgarishi mumkin.' },
  ]

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 text-center">{t('nav.help')}</h1>
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{f.q}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{f.a}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
