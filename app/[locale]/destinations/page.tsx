import { Directory, directoryMetadata } from '@/components/Directory'

export function generateStaticParams() { return [{ locale: 'en' }] }
export const metadata = directoryMetadata('en')
export default function DestinationsPage() { return <Directory locale="en" /> }
