import { LuLayoutGrid, LuList, LuSlidersHorizontal } from 'react-icons/lu'
import { Button, SegmentedControl, Select } from '@/components/ui'
import { content } from '@/config/content'
import { perPageOptions, sortOptions } from '@/config/listing'
import type { BookSort, ListingToolbarProps, ListingView } from '@/types'

const text = content.listing

const perPageSelectOptions = perPageOptions.map((value) => ({ value: String(value), label: String(value) }))

export const ListingToolbar = ({
  params,
  view,
  total,
  onChange,
  onOpenFilters,
  activeFilterCount,
}: ListingToolbarProps) => {
  const from = total === 0 ? 0 : (params.page - 1) * params.perPage + 1
  const to = Math.min(params.page * params.perPage, total)

  return (
    <div className="flex flex-col gap-3 border-b border-border pb-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {text.resultCount(from, to, total)}
        </p>
        <Button variant="outline" onClick={onOpenFilters} className="lg:hidden">
          <LuSlidersHorizontal aria-hidden="true" className="size-4" />
          {text.filtersButton}
          {activeFilterCount > 0 && (
            <span className="grid min-w-5 place-items-center rounded-pill bg-primary px-1 text-xs leading-5 text-primary-foreground">
              {activeFilterCount}
              <span className="sr-only"> active</span>
            </span>
          )}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <Select
          label={text.sortLabel}
          options={sortOptions}
          value={params.sort}
          onChange={(event) => onChange({ sort: event.target.value as BookSort })}
          className="w-full sm:w-auto"
        />
        <Select
          label={text.perPageLabel}
          options={perPageSelectOptions}
          value={String(params.perPage)}
          onChange={(event) => onChange({ perPage: Number(event.target.value) })}
        />
        <SegmentedControl<ListingView>
          label={text.viewLabel}
          name="listing-view"
          iconOnly
          value={view}
          onChange={(next) => onChange({ view: next })}
          options={[
            { value: 'grid', label: text.gridView, icon: LuLayoutGrid },
            { value: 'list', label: text.listView, icon: LuList },
          ]}
          className="ml-auto"
        />
      </div>
    </div>
  )
}
