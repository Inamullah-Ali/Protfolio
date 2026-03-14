function Heading({ heading, }: { heading: string; }) {

  return (
    <div className="text-center pt-12 md:pt-20 pb-6 md:pb-10 bg-light">
      <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl inline-block relative">
        {heading}
        <span className="block w-16 md:w-24 h-1 bg-primary mx-auto mt-2 rounded"></span>
      </h1>
    </div>
  )
}

export default Heading
