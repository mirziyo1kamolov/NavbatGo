import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  Search, Building2, MapPin, Clock, ArrowRight, Hospital, Landmark,
  Building, Sparkles, FlaskConical, GraduationCap, Car, Scissors, Smile, Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { organizations, platformStats, categories } from '@/data/mock'
import { useState } from 'react'

const iconMap: Record<string, React.ElementType> = {
  Hospital, FlaskConical, Building2: Building, Landmark, Shield, Sparkles, Scissors, Car, GraduationCap, Smile
}

export function HomePage() {
  const { t, i18n } = useTranslation()
  const [search, setSearch] = useState('')
  const lang = i18n.language as 'uz' | 'ru' | 'en'

  const getCategoryName = (catId: string) => {
    const cat = categories.find(c => c.id === catId)
    if (!cat) return ''
    return cat[`name_${lang}` as keyof typeof cat] as string || cat.name_uz
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-balance leading-tight">
                {t('hero.title')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={t('hero.searchPlaceholder')}
                    className="pl-10 h-12"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <Button size="lg" asChild>
                  <Link to={`/organizations${search ? `?q=${encodeURIComponent(search)}` : ''}`}>
                    {t('common.search')}
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link to="/book">{t('hero.bookNow')}</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/organizations">{t('hero.explore')}</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-3xl font-bold shadow-lg">
                    A-025
                  </div>
                  <p className="text-sm text-muted-foreground">{t('queue.yourNumber')}</p>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <span className="text-muted-foreground">{t('queue.currentlyServing')}:</span>
                    <Badge variant="success">A-019</Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/30 py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              { label: t('stats.organizations'), value: platformStats.organizations },
              { label: t('stats.branches'), value: platformStats.branches },
              { label: t('stats.todayAppointments'), value: platformStats.todayAppointments.toLocaleString() },
              { label: t('stats.activeQueues'), value: platformStats.activeQueues },
              { label: t('stats.completed'), value: platformStats.completed.toLocaleString() },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">{t('nav.services')}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.slice(0, 10).map((cat, i) => {
              const Icon = iconMap[cat.icon] || Building2
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/organizations?category=${cat.id}`}>
                    <Card className="h-full hover:border-primary/50 transition-colors cursor-pointer group">
                      <CardContent className="flex flex-col items-center justify-center p-6 gap-3 text-center">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-sm font-medium leading-tight">
                          {cat[`name_${lang}` as keyof typeof cat] as string}
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Organizations */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">{t('featured.title')}</h2>
            <Button variant="ghost" asChild>
              <Link to="/organizations" className="gap-1">
                {t('featured.viewAll')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {organizations.map((org, i) => (
              <motion.div
                key={org.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="h-full overflow-hidden">
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <Building2 className="h-12 w-12 text-primary/40" />
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg">{org.name}</CardTitle>
                      {org.is_accepting && (
                        <Badge variant="success" className="shrink-0">{t('featured.available')}</Badge>
                      )}
                    </div>
                    <CardDescription>{getCategoryName(org.category_id)}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span className="truncate">{org.city}, {org.address}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5" /> {org.branches_count} filial
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> ★ {org.rating}
                      </span>
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link to={`/organizations/${org.slug}`}>{t('featured.viewDetails')}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
