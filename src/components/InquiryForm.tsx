import { CheckCircle2, Send } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories } from '../data/products'

const inquiryTypes = ['Product Inquiry', 'Import Inquiry', 'Export Inquiry', 'Request a Quote', 'Supplier Partnership', 'General Business Inquiry']

type FormValues = Record<string, string | boolean>
const initialValues: FormValues = { fullName: '', company: '', email: '', phone: '', country: '', type: 'Product Inquiry', category: '', product: '', quantity: '', unit: '', destination: '', packaging: '', specs: '', message: '', consent: false }

export function InquiryForm() {
  const [params] = useSearchParams()
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  useEffect(() => {
    setValues(v => ({
      ...v,
      type: params.get('inquiry') === 'quote' ? 'Request a Quote' : v.type,
      category: params.get('category') || v.category,
      product: params.get('product') || v.product,
    }))
  }, [params])
  const update = (name: string, value: string | boolean) => setValues(v => ({ ...v, [name]: value }))
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!values.fullName) nextErrors.fullName = 'Please enter your full name.'
    if (!values.company) nextErrors.company = 'Please enter your company name.'
    if (!values.email || !/^\S+@\S+\.\S+$/.test(String(values.email))) nextErrors.email = 'Please enter a valid business email.'
    if (!values.country) nextErrors.country = 'Please enter your country.'
    if (!values.message) nextErrors.message = 'Please tell us a little about your requirement.'
    if (!values.consent) nextErrors.consent = 'Please confirm before submitting.'
    setErrors(nextErrors)
    if (!Object.keys(nextErrors).length) setSent(true)
  }
  if (sent) return <div className="form-success" role="status"><CheckCircle2 size={42} /><h3>Your inquiry is ready for delivery.</h3><p>This static website does not yet have a connected form service. Please configure a form endpoint or send your enquiry through the official business contact once it is available.</p><button className="text-link" onClick={() => { setSent(false); setValues(initialValues) }}>Submit another inquiry</button></div>
  return <form className="inquiry-form" noValidate onSubmit={submit}>
    <div className="form-grid">
      <Field label="Full name" name="fullName" value={values.fullName} onChange={update} error={errors.fullName} required />
      <Field label="Company name" name="company" value={values.company} onChange={update} error={errors.company} required />
      <Field label="Business email" name="email" value={values.email} onChange={update} error={errors.email} type="email" required />
      <Field label="Phone number" name="phone" value={values.phone} onChange={update} />
      <Field label="Country" name="country" value={values.country} onChange={update} error={errors.country} required />
      <Select label="Inquiry type" name="type" value={values.type} onChange={update} options={inquiryTypes} />
      <Select label="Product category" name="category" value={values.category} onChange={update} options={categories.map(c => c.name)} placeholder="Select a category" />
      <Field label="Product name" name="product" value={values.product} onChange={update} />
      <Field label="Required quantity" name="quantity" value={values.quantity} onChange={update} />
      <Field label="Unit of measurement" name="unit" value={values.unit} onChange={update} placeholder="e.g. MT, cartons" />
      <Field label="Destination country" name="destination" value={values.destination} onChange={update} />
      <Field label="Preferred packaging" name="packaging" value={values.packaging} onChange={update} />
    </div>
    <Field label="Additional product specifications" name="specs" value={values.specs} onChange={update} />
    <Field label="Message" name="message" value={values.message} onChange={update} error={errors.message} required multiline placeholder="Please include product, quality, packaging, quantity, and timing requirements." />
    <label className="consent"><input type="checkbox" checked={Boolean(values.consent)} onChange={event => update('consent', event.target.checked)} /><span>I agree that Gayatri Agro Seeds may use the information provided to respond to this business inquiry.</span></label>{errors.consent && <p className="error-text">{errors.consent}</p>}
    <button className="button" type="submit">Submit Inquiry <Send size={16} /></button><p className="form-disclaimer">Form submission is not connected to a delivery service yet. Configure a secure form provider or backend before publishing.</p>
  </form>
}

function Field({ label, name, value, onChange, type = 'text', error, required, multiline, placeholder }: { label: string; name: string; value: string | boolean; onChange: (name: string, value: string) => void; type?: string; error?: string; required?: boolean; multiline?: boolean; placeholder?: string }) {
  return <label className={`field ${multiline ? 'field-wide' : ''}`}><span>{label}{required && <b> *</b>}</span>{multiline ? <textarea name={name} value={String(value)} onChange={e => onChange(name, e.target.value)} placeholder={placeholder} aria-invalid={Boolean(error)} /> : <input name={name} type={type} value={String(value)} onChange={e => onChange(name, e.target.value)} placeholder={placeholder} aria-invalid={Boolean(error)} />}{error && <small>{error}</small>}</label>
}

function Select({ label, name, value, onChange, options, placeholder }: { label: string; name: string; value: string | boolean; onChange: (name: string, value: string) => void; options: string[]; placeholder?: string }) {
  return <label className="field"><span>{label}</span><select name={name} value={String(value)} onChange={e => onChange(name, e.target.value)}>{placeholder && <option value="">{placeholder}</option>}{options.map(option => <option key={option}>{option}</option>)}</select></label>
}
