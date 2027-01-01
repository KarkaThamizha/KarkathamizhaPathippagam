import type { AddressBlockProps } from '@/types'

export const AddressBlock = ({ address, extra }: AddressBlockProps) => (
  <address className="flex flex-col text-sm leading-relaxed not-italic">
    <span className="font-medium">{address.fullName}</span>
    <span>{address.line1}</span>
    {address.line2 && <span>{address.line2}</span>}
    {address.landmark && <span>{address.landmark}</span>}
    <span>
      {address.city}, {address.state} {address.pincode}
    </span>
    {extra}
  </address>
)
