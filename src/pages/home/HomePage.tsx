import { BlogPostCard } from '@/components/blog'
import { BookCard, BookCardSkeleton, BookCarousel, BookMiniList } from '@/components/book'
import { QueryState, Seo } from '@/components/common'
import { FeaturedAuthorCard, HeroSlide, TestimonialCard } from '@/components/home'
import { ButtonLink, Carousel, Container, Section, SectionHeading, Skeleton } from '@/components/ui'
import { content } from '@/config/content'
import { site } from '@/config/site'
import { useBookCollection } from '@/hooks/queries/useBookCollection'
import { useFeaturedAuthor } from '@/hooks/queries/useFeaturedAuthor'
import { useLatestPosts } from '@/hooks/queries/useLatestPosts'
import { useTestimonials } from '@/hooks/queries/useTestimonials'
import { paths } from '@/routes/paths'

const text = content.home

export const HomePage = () => {
  const heroBooks = useBookCollection('hero')
  const spotlightBooks = useBookCollection('spotlight')
  const featuredBooks = useBookCollection('featured')
  const bestSellers = useBookCollection('bestsellers')
  const featuredAuthor = useFeaturedAuthor()
  const latestPosts = useLatestPosts(3)
  const testimonials = useTestimonials()

  return (
    <>
      <Seo path={paths.home} description={text.seoDescription} />

      {/* Hero: welcome message + highlighted books */}
      <Section spacing="md" className="bg-surface-muted">
        <Container className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold tracking-widest text-link uppercase">{text.eyebrow}</p>
            <h1 className="text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">{site.name}</h1>
            <p className="max-w-prose text-base text-muted-foreground sm:text-lg">{text.intro}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ButtonLink to={paths.books} size="lg">
                {text.primaryCta}
              </ButtonLink>
              <ButtonLink to={paths.about} size="lg" variant="outline">
                {text.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          <QueryState query={heroBooks} loading={<Skeleton className="h-64 w-full rounded-card" />}>
            {(books) => (
              <Carousel label={text.heroLabel}>
                {books.map((book) => (
                  <HeroSlide key={book.id} book={book} />
                ))}
              </Carousel>
            )}
          </QueryState>
        </Container>
      </Section>

      {/* On sale now */}
      <Section aria-labelledby="home-spotlight" spacing="sm" className="pt-10 md:pt-14">
        <Container>
          <SectionHeading id="home-spotlight" title={text.spotlightTitle} />
          <QueryState
            query={spotlightBooks}
            loading={
              <div className="grid gap-4 md:grid-cols-3">
                <Skeleton className="h-44" />
                <Skeleton className="h-44" />
                <Skeleton className="h-44" />
              </div>
            }
          >
            {(books) => (
              <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {books.map((book) => (
                  <li key={book.id}>
                    <BookCard book={book} variant="horizontal" />
                  </li>
                ))}
              </ul>
            )}
          </QueryState>
        </Container>
      </Section>

      {/* Featured books */}
      <Section aria-labelledby="home-featured" spacing="sm">
        <Container>
          <QueryState
            query={featuredBooks}
            loading={
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                {Array.from({ length: 5 }, (_, index) => (
                  <BookCardSkeleton key={index} />
                ))}
              </div>
            }
          >
            {(books) => (
              <BookCarousel
                label={text.featuredTitle}
                books={books}
                heading={<SectionHeading id="home-featured" title={text.featuredTitle} className="mb-0" />}
              />
            )}
          </QueryState>
        </Container>
      </Section>

      {/* Featured author + best sellers */}
      <Section spacing="sm">
        <Container className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          <section aria-labelledby="home-author" className="min-w-0 lg:col-span-2">
            <SectionHeading id="home-author" title={text.featuredAuthorTitle} />
            <QueryState query={featuredAuthor} loading={<Skeleton className="h-64 rounded-card" />}>
              {(featured) => <FeaturedAuthorCard featured={featured} />}
            </QueryState>
          </section>

          <section aria-labelledby="home-bestsellers" className="min-w-0">
            <SectionHeading id="home-bestsellers" title={text.bestSellersTitle} />
            <QueryState query={bestSellers} loading={<Skeleton className="h-64 rounded-card" />}>
              {(books) => (
                <div className="rounded-card border border-border bg-surface p-4">
                  <BookMiniList books={books} />
                </div>
              )}
            </QueryState>
          </section>
        </Container>
      </Section>

      {/* Blog + testimonials */}
      <Section spacing="sm" className="pb-14 md:pb-20">
        <Container className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          <section aria-labelledby="home-blog" className="min-w-0 lg:col-span-2">
            <QueryState query={latestPosts} loading={<Skeleton className="h-48 rounded-card" />}>
              {(posts) => (
                <Carousel
                  label={text.blogTitle}
                  itemClassName="basis-full xl:basis-1/2"
                  heading={
                    <SectionHeading
                      id="home-blog"
                      title={text.blogTitle}
                      className="mb-0"
                      actions={
                        <ButtonLink to={paths.blog} variant="ghost" size="sm">
                          {text.viewAll}
                        </ButtonLink>
                      }
                    />
                  }
                >
                  {posts.map((post) => (
                    <BlogPostCard key={post.id} post={post} />
                  ))}
                </Carousel>
              )}
            </QueryState>
          </section>

          <section aria-labelledby="home-testimonials" className="min-w-0">
            <QueryState query={testimonials} loading={<Skeleton className="h-48 rounded-card" />}>
              {(items) => (
                <Carousel
                  label={text.testimonialsTitle}
                  heading={<SectionHeading id="home-testimonials" title={text.testimonialsTitle} className="mb-0" />}
                >
                  {items.map((testimonial) => (
                    <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                  ))}
                </Carousel>
              )}
            </QueryState>
          </section>
        </Container>
      </Section>
    </>
  )
}
