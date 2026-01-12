import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navigation/navbar"
import { BookOpen, GraduationCap, FileCheck, Award, Sparkles } from "lucide-react"
import Footer from "@/components/navigation/footer"

export default function HomePage() {
  // throw new Error("THIS FILE IS RENDERING")
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">

   
        
        <div className="container relative mx-auto px-4 py-32 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/90 backdrop-blur-sm">
            <Sparkles className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-7xl">
            Your Academic Journey 
            <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Starts Here
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/80">
            Professional academic testing and evaluation system. Apply for tests, submit your work, and track your
            progress all in one place with our modern platform.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8" asChild>
              <Link href="/tests">Browse Tests</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 border-2 px-8 bg-transparent" asChild>
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">Everything You Need</h2>
          <p className="mt-2 text-muted-foreground">Complete platform for academic excellence</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

         <Card className="border-2 transition-all hover:shadow-lg hover:shadow-primary/20">
  <CardHeader>
    <div className="relative mb-3 h-14 w-14">
      {/* Icon background */}
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/60">
        <BookOpen className="h-7 w-7 text-primary-foreground" />
      </div>

      {/* Step number */}
      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground text-xs font-bold text-primary shadow">
        1
      </span>
    </div>

    <CardTitle>Browse Tests</CardTitle>
    <CardDescription className="leading-relaxed">
      Discover available academic tests
    </CardDescription>
  </CardHeader>
</Card>


          <Card className="border-2 transition-all hover:shadow-lg hover:shadow-secondary/20">
            <CardHeader>
               <div className="relative mb-3 h-14 w-14">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-secondary/60">
                <GraduationCap className="h-7 w-7 text-secondary-foreground" />
               </div>
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground text-xs font-bold text-primary shadow">
                    2
                 </span>
              </div>
                
   

              <CardTitle>  Apply Online</CardTitle>
              <CardDescription className="leading-relaxed">
                Simple application process
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg hover:shadow-accent/20">
            <CardHeader>
                <div className="relative mb-3 h-14 w-14">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent/60">
                    <FileCheck className="h-7 w-7 text-accent-foreground" />
                  </div>
           
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground text-xs font-bold text-primary shadow">
                    3
                  </span>
                     </div>
              <CardTitle>  Submit Work</CardTitle>
              <CardDescription className="leading-relaxed">Upload your test submissions easily</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg hover:shadow-success/20">
            <CardHeader>
                <div className="relative mb-3 h-14 w-14">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-success to-success/60">
                <Award className="h-7 w-7 text-success-foreground" />
              </div>
   <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-lg bg-primary-foreground text-xs font-bold text-primary shadow">
                    4
                  </span>
                     </div>

              <CardTitle>  Track Results</CardTitle>
              <CardDescription className="leading-relaxed">View your scores and detailed feedback</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="relative overflow-hidden border-t-2 border-primary/20">
        {/* <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/abstract-gradient-waves-in-yellow-coral-and-teal-c.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        /> */}
        <div className="container relative mx-auto px-4 py-20 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-4xl font-bold">Ready to get started?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Create an account and start your academic journey today with our comprehensive platform
            </p>
            <Button size="lg" className="mt-8 h-12 px-8" asChild>
              <Link href="/auth/register">Sign up now</Link>
            </Button>
          </div>
        </div>

        <Footer ></Footer>
      </section>
    </div>
  )
}
