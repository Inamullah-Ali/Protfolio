import { Cat, ScreenShare } from "lucide-react";
import type { IProject, ITech } from "../types/project";

function Projects({ icon: Icon, heading, description, tech,tools }: IProject) {
  return (
    <div className="card group pb-6">
      <div className="w-full h-48 bg-primary group-hover:bg-primary/80 flex items-center justify-center">
        <Icon className="size-14 text-white" />
      </div>
      <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-bold px-8 text-2xl">{heading}</h1>
        <p className="text-lg px-8 py-2">{description}</p>
      </div>
      <div className="w-full flex flex-row gap-4 px-8">
        {tech.map((tec, index) => (
          <Badge key={index} name={tec.name} />
        ))}
        </div>
      <div className="w-full flex flex-row gap-4 px-8">
        {tools?.map((tec, index) => (
          <Badge key={index} name={tec} /> // vscode
        ))}
      </div>
      <div className="w-full flex flex-row gap-4 px-8">
        <div className="flex gap-2 text-primary px-2 py-1 font-bold rounded-xl">
          <ScreenShare />
          <p>Live Demo</p>
        </div>
        <div className="flex gap-2 text-primary px-2 py-1 font-bold rounded-xl">
          <Cat />
          <p className="font-roboto">Source code</p>
        </div>
      </div>
      </div>
    </div>
  );
}
export default Projects;

function Badge({ name }: ITech) { // {name:'vscode'}
  return (
    <span className="bg-primary/10 text-primary text-sm p-1 font-bold rounded-lg roboto antialiased ">
      {name}
    </span>
  );
}
