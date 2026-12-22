import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, Ticket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { organizations, branches, services } from '@/data/mock'
import { generateReference, generateTrackingToken } from '@/lib/utils'

const steps = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7'] as const

export function BookingPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(0)
  const [selectedOrg, setSelectedOrg] = useState(searchParams.get('org') || '')
  const [selectedBranch, setSelectedBranch] = useState(searchParams.get('branch') || '')
  const [selectedService, setSelectedService] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [booking, setBooking] = useState<{
    queueNumber: string
    reference: string
    trackingToken: string
  } | null>(null)

  const org = organizations.find((o) => o.slug === selectedOrg || o.id === selectedOrg)
  const orgBranches = branches.filter((b) => b.organization_id === org?.id)
  const orgServices = services.filter((s) => s.organization_id === org?.id)

  const times = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00']

  const canNext = () => {
    if (step === 0) return !!selectedOrg
    if (step === 1) return !!selectedBranch
    if (step === 2) return !!selectedService
    if (step === 3) return !!selectedDate
    if (step === 4) return !!selectedTime
    if (step === 5) return name.trim().length >= 2 && phone.replace(/\D/g, '').length >= 9
    return true
  }

  const handleConfirm = () => {
    const queueNum = `A-${String(Math.floor(Math.random() * 90) + 10).padStart(3, '0')}`
    const ref = generateReference()
    const token = generateTrackingToken()
    setBooking({ queueNumber: queueNum, reference: ref, trackingToken: token })
    setConfirmed(true)
    // In production: call Supabase RPC to create appointment atomically
  }

  if (confirmed && booking) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-lg">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-16 w-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-success" />
              </div>
              <CardTitle className="text-2xl">{t('booking.success')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="inline-flex flex-col items-center gap-2 p-6 rounded-2xl bg-primary/10 border">
                <span className="text-sm text-muted-foreground">{t('booking.queueNumber')}</span>
                <span className="text-4xl font-bold text-primary">{booking.queueNumber}</span>
              </div>
              <div className="text-sm space-y-1">
                <p><span className="text-muted-foreground">{t('booking.reference')}:</span> <code className="font-mono font-medium">{booking.reference}</code></p>
                <p className="text-muted-foreground">{org?.name} · {selectedDate} {selectedTime}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Button asChild>
                  <Link to={`/track/${booking.trackingToken}`}>{t('booking.track')}</Link>
                </Button>
                <Button variant="outline" onClick={() => window.print()}>
                  {t('booking.downloadTicket')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">{t('booking.title')}</h1>

      {/* Progress */}
      <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-1 shrink-0">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium ${
              i < step ? 'bg-primary text-primary-foreground' :
              i === step ? 'bg-primary/20 text-primary border-2 border-primary' :
              'bg-muted text-muted-foreground'
            }`}>
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            {i < steps.length - 1 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>{t(`booking.${steps[step]}`)}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {step === 0 && (
                <div className="space-y-2">
                  {organizations.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setSelectedOrg(o.slug)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors ${
                        selectedOrg === o.slug ? 'border-primary bg-primary/5' : 'hover:bg-accent'
                      }`}
                    >
                      <p className="font-medium">{o.name}</p>
                      <p className="text-sm text-muted-foreground">{o.city}</p>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-2">
                  {orgBranches.length > 0 ? orgBranches.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setSelectedBranch(b.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors ${
                        selectedBranch === b.id ? 'border-primary bg-primary/5' : 'hover:bg-accent'
                      }`}
                    >
                      <p className="font-medium">{b.name}</p>
                      <p className="text-sm text-muted-foreground">{b.address}</p>
                    </button>
                  )) : (
                    <p className="text-muted-foreground text-sm">Filial tanlanmagan — demo rejimida davom eting</p>
                  )}
                  {orgBranches.length === 0 && (
                    <Button onClick={() => { setSelectedBranch('demo'); setStep(2) }}>Davom etish</Button>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-2">
                  {orgServices.length > 0 ? orgServices.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedService(s.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors ${
                        selectedService === s.id ? 'border-primary bg-primary/5' : 'hover:bg-accent'
                      }`}
                    >
                      <p className="font-medium">{s.name}</p>
                      <p className="text-sm text-muted-foreground">{s.duration_minutes} daqiqa</p>
                    </button>
                  )) : (
                    <button
                      onClick={() => setSelectedService('demo-svc')}
                      className="w-full text-left p-4 rounded-lg border border-primary bg-primary/5"
                    >
                      <p className="font-medium">Umumiy xizmat (demo)</p>
                      <p className="text-sm text-muted-foreground">20 daqiqa</p>
                    </button>
                  )}
                </div>
              )}

              {step === 3 && (
                <Input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              )}

              {step === 4 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {times.map((tm) => (
                    <button
                      key={tm}
                      onClick={() => setSelectedTime(tm)}
                      className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                        selectedTime === tm ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-accent'
                      }`}
                    >
                      {tm}
                    </button>
                  ))}
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t('booking.fullName')}</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ism Familiya" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t('booking.phone')}</label>
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998 90 123 45 67" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t('booking.note')}</label>
                    <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ixtiyoriy" />
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Tashkilot</span><span className="font-medium">{org?.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Sana</span><span className="font-medium">{selectedDate}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Vaqt</span><span className="font-medium">{selectedTime}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Ism</span><span className="font-medium">{name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Telefon</span><span className="font-medium">{phone}</span></div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-6">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          {t('common.back')}
        </Button>
        {step < 6 ? (
          <Button disabled={!canNext()} onClick={() => setStep((s) => s + 1)}>
            {t('common.next')}
          </Button>
        ) : (
          <Button onClick={handleConfirm}>{t('booking.confirm')}</Button>
        )}
      </div>
    </div>
  )
}
