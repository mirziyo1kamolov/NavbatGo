import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Ticket, Users, Clock, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function TrackingPage() {
  const { token } = useParams()
  const { t } = useTranslation()

  // Demo data — in production fetch by tracking token from Supabase
  const demo = {
    queueNumber: 'A-025',
    currentlyServing: 'A-019',
    peopleAhead: 5,
    status: 'waiting' as const,
    organization: 'Medion Clinic',
    branch: 'Medion Chilonzor',
    service: 'Umumiy konsultatsiya',
    date: '2026-12-22',
    time: '10:30',
    reference: 'NG-DEMO-REF',
    estimatedWait: 25,
  }

  if (!token) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground mb-4">Tracking token topilmadi</p>
        <Button asChild><Link to="/">{t('common.back')}</Link></Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-lg">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">{t('nav.myQueue')}</h1>
          <p className="text-sm text-muted-foreground mt-1">{demo.reference}</p>
        </div>

        <Card className="overflow-hidden">
          <div className="bg-primary text-primary-foreground p-8 text-center">
            <p className="text-sm opacity-80 mb-2">{t('queue.yourNumber')}</p>
            <p className="text-5xl font-bold tracking-tight">{demo.queueNumber}</p>
            <Badge className="mt-4 bg-white/20 text-white border-0">
              {t(`queue.status.${demo.status}`)}
            </Badge>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 rounded-xl bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">{t('queue.currentlyServing')}</p>
                <p className="text-2xl font-bold text-primary">{demo.currentlyServing}</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">{t('queue.peopleAhead')}</p>
                <p className="text-2xl font-bold flex items-center justify-center gap-1">
                  <Users className="h-5 w-5" /> {demo.peopleAhead}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
              <Clock className="h-4 w-4" />
              {t('queue.estimatedWait')}: ~{demo.estimatedWait} {t('common.minutes')}
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '60%' }}
                transition={{ duration: 1 }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ma'lumotlar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tashkilot</span>
              <span className="font-medium">{demo.organization}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Filial</span>
              <span className="font-medium">{demo.branch}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Xizmat</span>
              <span className="font-medium">{demo.service}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sana / Vaqt</span>
              <span className="font-medium">{demo.date} {demo.time}</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">{t('queue.cancel')}</Button>
          <Button variant="outline" className="flex-1">{t('queue.reschedule')}</Button>
        </div>
      </motion.div>
    </div>
  )
}
