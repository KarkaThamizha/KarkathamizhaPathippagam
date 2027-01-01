import { Input, Select } from '@/components/ui'
import { content } from '@/config/content'
import { indianStates } from '@/config/indianStates'
import type { AddressFieldsProps } from '@/types'

const text = content.checkout.address

const stateOptions = [
  { value: '', label: text.selectState },
  ...indianStates.map((state) => ({ value: state.name, label: state.name })),
]

/** Indian address fields. `kind` keeps delivery and billing autocomplete sections separate. */
export const AddressFields = ({ kind, field }: AddressFieldsProps) => {
  const section = `section-${kind} ${kind === 'delivery' ? 'shipping' : 'billing'}`

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Input {...field(`${kind}.fullName`)} label={`${text.fullName} *`} autoComplete={`${section} name`} required />
      </div>
      <div className="sm:col-span-2">
        <Input
          {...field(`${kind}.line1`)}
          label={`${text.line1} *`}
          autoComplete={`${section} address-line1`}
          required
        />
      </div>
      <Input {...field(`${kind}.line2`)} label={text.line2} autoComplete={`${section} address-line2`} />
      <Input {...field(`${kind}.landmark`)} label={text.landmark} />
      <Input
        {...field(`${kind}.city`)}
        label={`${text.city} *`}
        autoComplete={`${section} address-level2`}
        required
      />
      <Select
        {...field(`${kind}.state`)}
        label={`${text.state} *`}
        layout="stacked"
        options={stateOptions}
        autoComplete={`${section} address-level1`}
        required
      />
      <Input
        {...field(`${kind}.pincode`)}
        label={`${text.pincode} *`}
        inputMode="numeric"
        autoComplete={`${section} postal-code`}
        maxLength={6}
        required
      />
    </div>
  )
}
