import type { IService } from "../types/service"

function Services({ icon:Icon, heading, description }: IService) {

  return (
  <>
    <div className="card group px-4 py-14">
        <div className="size-28 bg-primary group-hover:bg-primary/80 rounded-full flex items-center justify-center">
            <Icon className="size-10 text-white" />
        </div>
            <h1 className="font-bold text-center text-2xl">{heading}</h1>
            <p className="text-xl text-center px-4">{description}</p>
    </div>
  </>
  )
}

export default Services