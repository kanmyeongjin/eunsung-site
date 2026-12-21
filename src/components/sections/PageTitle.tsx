type PageTitleProps = {
  title: string
  description: string
}

export default function PageTitle({ title, description }: PageTitleProps) {
  return (
    <div className="border-b border-rule bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-xl text-steel">{description}</p>
      </div>
    </div>
  )
}
