import { StatusBar } from "@/components/layout/StatusBar"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HomeV2 } from "@/components/home/HomeV2"

export default function HomePage() {
  return (
    <>
      <StatusBar />
      <Header />
      <main id="main-content">
        <HomeV2 />
      </main>
      <Footer />
    </>
  )
}
