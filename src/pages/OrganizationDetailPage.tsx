import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Globe, Clock, Building2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { organizations, branches, services, categories } from '@/data/mock'

export function OrganizationDetailPage() {
  const { slug } = useParams()
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'uz' | 'ru' | 'en'

  const org = organizations.find((o) => o.slug === slug)
  if (!org) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground mb-4">{t('common.noResults')}</p>
        <Button asChild><Link to="/organizations">{t('common.back')}</Link></Button>
      </div>
    )
  }

  const orgBranches = branches.filter((b) => b.organization_id === org.id)
  const orgServices = services.filter((s) => s.organization_id === org.id)
  const cat = categories.find((c) => c.id === org.category_id)

  return (
    <div className="container mx-auto px-4 py-10">
      <Button variant="ghost" asChild className="mb-6 gap-2">
        <Link to="/organizations"><ArrowLeft className="h-4 w-4" /> {t('common.back')}</Link>
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Building2 className="h-16 w-16 text-primary/40" />
          </div>

          <div>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-3xl font-bold">{org.name}</h1>
                <p className="text-muted-foreground mt-1">
                  {cat ? (cat[`name_${lang}` as keyof typeof cat] as string) : ''}
                </p>
              </div>
              {org.is_accepting && <Badge variant="success" className="text-sm">{t('featured.available')}</Badge>}
            </div>
            <p className="mt-4 text-muted-foreground leading-relaxed">{org.description}</p>
          </div>

          {/* Branches */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Filiallar</h2>
            <div className="space-y-3">
              {orgBranches.length > 0 ? orgBranches.map((br) => (
                <Card key={br.id}>
                  <CardContent className="p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">{br.name}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3.5 w-3.5" /> {br.address}
                      </p>
                    </div>
                    <Button size="sm" asChild>
                      <Link to={`/book?org=${org.slug}&branch=${br.id}`}>{t('nav.getQueue')}</Link>
                    </Button>
                  </CardContent>
                </Card>
              )) : (
                <p className="text-sm text-muted-foreground">Filial ma'lumoti tez orada qo'shiladi</p>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-xl font-semibold mb-4">{t('nav.services')}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {orgServices.length > 0 ? orgServices.map((svc) => (
                <Card key={svc.id}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{svc.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{svc.duration_minutes} {t('common.minutes')}</p>
                    {svc.price && <p className="text-sm font-medium mt-1">{svc.price.toLocaleString()} so'm</p>}
                  </CardContent>
                </Card>
              )) : (
                <p className="text-sm text-muted-foreground">Xizmatlar tez orada qo'shiladi</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Aloqa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {org.address && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <span>{org.address}</span>
                </div>
              )}
              {org.contact_phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${org.contact_phone}`} className="hover:underline">{org.contact_phone}</a>
                </div>
              )}
              {org.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a href={org.website} target="_blank" rel="noopener" className="hover:underline truncate">{org.website}</a>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>★ {org.rating} ({org.review_count} sharh)</span>
              </div>
            </CardContent>
          </Card>

          <Button asChild size="lg" className="w-full">
            <Link to={`/book?org=${org.slug}`}>{t('nav.getQueue')}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
