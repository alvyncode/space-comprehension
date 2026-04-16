import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import ButtonFigure from './ButtonFigure'
import GraphicFunctionButton from './GraphicFunction/GraphicFunctionButton'
export default function GeometryGraphicMenu({ onNavigate }) {
  return (
    <div className="h-screen w-full pr-4">
      <div className="mx-auto w-full max-w-lg divide-y divide-white/5 rounded-xl">
        <Disclosure as="div" className="p-6" defaultOpen={true}>
          <DisclosureButton className="group flex w-full items-center justify-between">
            <span className="text-2xl font-bold text-black">
              Geométrie
            </span>
            <ChevronDownIcon className="size-7 fill-black/50 group-data-hover:fill-black group-data-open:rotate-180" />
          </DisclosureButton>
            <DisclosurePanel className="mt-2 text-sm/5 text-black">
                <ButtonFigure nom = "Cube" imageSource = "../src/assets/cube.png" altImage = "image_cube"/>
                <ButtonFigure nom = "Tétraèdre" imageSource = "../src/assets/Tetrahedron.png" altImage = "image_tetraedre"/>
                <ButtonFigure nom = "Plan" imageSource = "../src/assets/plan.png" altImage = "image_plan"/>
                <ButtonFigure nom = "Droite" imageSource = "../src/assets/droite.png" altImage = "image_droite"/>
            </DisclosurePanel>
        </Disclosure>
        <Disclosure as="div" className="p-6">
          <DisclosureButton className="group flex w-full items-center justify-between">
            <span className="text-2xl font-bold text-black">
             Graphique
            </span>
            <ChevronDownIcon className="size-7 fill-black/50 group-data-hover:fill-black group-data-open:rotate-180" />
          </DisclosureButton>
          <DisclosurePanel className="mt-2 text-sm/5 text-black">
            <GraphicFunctionButton onNavigate={onNavigate}></GraphicFunctionButton>
          </DisclosurePanel>
        </Disclosure>
      </div>
    </div>
  )
}
