import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Search, MapPin, Building2, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { organizations, categories, regions } from '@/data/mock'

export function OrganizationsPage() {
  const { t, i18n } = useTranslation()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [region, setRegion] = useState('')
  const lang = i18n.language as 'uz' | 'ru' | 'en'

  const filtered = useMemo(() => {
    return organizations.filter((org) => {
      if (query && !org.name.toLowerCase().includes(query.toLowerCase()) &&
          !org.description.toLowerCase().includes(query.toLowerCase())) return false
      if (category && org.category_id !== category) return false
      if (region && org.region !== region) return false
      return true
    })
  }, [query, category, region])

  const getCategoryName = (catId: string) => {
    const cat = categories.find(c => c.id === catId)
    if (!cat) return ''
    return (cat[`name_${lang}` as keyof typeof cat] as string) || cat.name_uz
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">{t('nav.organizations')}</h1>
      <p className="text-muted-foreground mb-8">Tashkilotlarni qidiring va navbat oling</p>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('hero.searchPlaceholder')}
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">{t('common.filter')} — {t('nav.services')}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {(c[`name_${lang}` as keyof typeof c] as string)}
            </option>
          ))}
        </select>
        <select
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="">{t('hero.region')}</option>
          {regions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Filter className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>{t('common.noResults')}</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((org, i) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="h-full">
                <div className="h-28 bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center">
                  <Building2 className="h-10 w-10 text-primary/40" />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{org.name}</CardTitle>
                    {org.is_accepting && <Badge variant="success">{t('featured.available')}</Badge>}
                  </div>
                  <CardDescription>{getCategoryName(org.category_id)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="truncate">{org.city}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild className="flex-1" size="sm">
                      <Link to={`/organizations/${org.slug}`}>{t('featured.viewDetails')}</Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/book?org=${org.slug}`}>{t('nav.getQueue')}</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
