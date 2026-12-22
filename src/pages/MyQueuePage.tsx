import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Ticket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function MyQueuePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [ref, setRef] = useState('')
  const [token, setToken] = useState('')

  const handleTrack = () => {
    if (token.trim()) {
      navigate(`/track/${token.trim()}`)
    } else if (ref.trim()) {
      // Demo: use reference as pseudo-token
      navigate(`/track/demo-${ref.trim()}`)
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-md">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
            <Ticket className="h-6 w-6 text-primary" />
          </div>
          <CardTitle>{t('nav.myQueue')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">{t('booking.reference')}</label>
            <Input
              placeholder="NG-XXXX-XXXX"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Tracking token (ixtiyoriy)</label>
            <Input
              placeholder="Secure tracking link token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </div>
          <Button className="w-full" onClick={handleTrack} disabled={!ref && !token}>
            {t('booking.track')}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
