import Container from "@/components/common/Container"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import CalendarInput from "@/components/base/CalendarInput"
import Card from "@/components/common/Card"
import { AccordionDemo } from "@/components/base/Accordion"
// import hero from "@/assets/hero2.jpg"


const home = () => {
  return (
    <>
      <div className="bg-black py-8">  
        <Container className="h-[80vh] relative">
          <div className="h-[80vh] bg-[url(./assets/MainHero.jpg)] absolute inset-0 bg-cover bg-center mx-8 rounded-lg"></div>
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <h1 className="text-5xl font-bold text-white">Welcome to Urugano Realty</h1>
            <p className="text-xl text-white">Discover your dream home with Urugano Realty</p>
            <Button className="mt-4" size="lg">Get Started</Button>
          </div>
        </Container>
      </div>

      <div className="py-8 my-8">
        <Container>
          <form>
              <div className="grid grid-cols-5 gap-4 items-end">
                <div>
                  <Label>Location</Label>
                  <Input className="w-full mt-2"/>
                </div>
                <div>
                  <CalendarInput label="Date"/>
                </div>
                <div>
                  <Label>Min Price</Label>
                  <Input className="w-full mt-2"/>
                </div>
                <div>
                  <Label>Max Price</Label>
                  <Input className="w-full mt-2"/>
                </div>
                <Button className="mt-4" size="lg">Search</Button>
              </div>
          </form>
        </Container>
      </div>

      <div>
        <Container>
          <h2 className="text-3xl font-bold mb-4">Featured Properties</h2>
          <div className="grid grid-cols-4 gap-8">
            { Array.from({ length: 12 }).map((_, index) => (
              <Card key={index} className={index % 2 === 0 ? 'bg-primary' : 'bg-secondary'}/>
            )) }
          </div>
        </Container>
      </div>

      <div>
        <Container className="my-12">
          <AccordionDemo />
        </Container>
      </div>
    </>
  )
}

export default home   