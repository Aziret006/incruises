"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Ship,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Play,
  Check,
  Utensils,
  Wine,
  Camera,
  Bed,
  Waves,
  MessageCircle,
  Menu,
  X,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react"

export default function HomePage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [scrollY, setScrollY] = useState(0)
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const benefits = [
    {
      icon: <Utensils className="w-8 h-8 text-orange-500" />,
      title: "Шведский стол 24/7",
      description: "Неограниченное питание высочайшего качества в любое время дня и ночи",
    },
    {
      icon: <Wine className="w-8 h-8 text-purple-500" />,
      title: "Напитки включены",
      description: "Соки, вино, коктейли и безалкогольные напитки без доплат",
    },
    {
      icon: <Bed className="w-8 h-8 text-blue-500" />,
      title: "Комфортные каюты",
      description: "Уютные номера с видом на океан и всеми удобствами",
    },
    {
      icon: <Camera className="w-8 h-8 text-green-500" />,
      title: "Экскурсии включены",
      description: "Посещение самых красивых мест мира с профессиональными гидами",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Всего $100 в месяц",
      description: "Небольшой ежемесячный взнос открывает доступ к роскошным круизам",
    },
    {
      number: "02",
      title: "Пригласите 5 друзей",
      description: "Поделитесь возможностью с близкими и получите бесплатные круизы",
    },
    {
      number: "03",
      title: "Через 6 месяцев в круиз",
      description: "Уже через полгода вы можете отправиться в свое первое путешествие",
    },
    {
      number: "04",
      title: "Путешествуйте бесплатно",
      description: "Наслаждайтесь роскошными круизами без дополнительных затрат",
    },
  ]

  const inclusions = [
    {
      title: "Питание премиум-класса",
      description: "Рестораны мирового уровня, шведские столы, специальные диеты",
      features: ["Завтрак, обед, ужин", "Закуски 24/7", "Специальные меню", "Диетическое питание"],
    },
    {
      title: "Развлечения на борту",
      description: "Шоу, концерты, дискотеки, спа-процедуры и многое другое",
      features: ["Театральные шоу", "Живая музыка", "Танцевальные вечера", "Спа и фитнес"],
    },
    {
      title: "Экскурсионная программа",
      description: "Посещение самых красивых портов мира с профессиональными гидами",
      features: ["Обзорные экскурсии", "Культурные туры", "Природные достопримечательности", "Местная кухня"],
    },
    {
      title: "Комфорт и сервис",
      description: "Уборка каюты, консьерж-сервис, Wi-Fi и все необходимое для отдыха",
      features: ["Ежедневная уборка", "Консьерж 24/7", "Wi-Fi на борту", "Прачечная"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Ship className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">InCruises</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("benefits")}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Что включено
            </button>
            <button
              onClick={() => scrollToSection("program")}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Программа
            </button>
            <button
              onClick={() => scrollToSection("inclusions")}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Услуги
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Контакты
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <Button className="hidden md:block bg-blue-600 hover:bg-blue-700">Присоединиться</Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              <button
                onClick={() => scrollToSection("benefits")}
                className="block w-full text-left py-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                Что включено
              </button>
              <button
                onClick={() => scrollToSection("program")}
                className="block w-full text-left py-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                Программа
              </button>
              <button
                onClick={() => scrollToSection("inclusions")}
                className="block w-full text-left py-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                Услуги
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left py-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                Контакты
              </button>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-4">Присоединиться</Button>
            </nav>
          </div>
        )}
      </header>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full relative"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
            }}
          >
            <img
              src="/video-poster.webp"
              alt="Роскошный круизный лайнер"
              className="w-full h-full object-cover"
              style={{
                transform: `scale(${1.1 - scrollY * 0.0002})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent"></div>
          </div>
        </div>

        {/* Hero Content */}
        <div
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        >
          <Badge className="mb-6 bg-green-500/20 text-green-100 border-green-300/30">✨ Все включено</Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Роскошные <span className="text-yellow-400">круизы</span>
            <br />
            <span className="text-green-400">Все включено</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Питание, напитки, развлечения, экскурсии - все бесплатно на борту. Всего $100 в месяц за доступ к роскоши
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={() => scrollToSection("contact")}  size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 text-lg">
              Узнать подробности
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              onClick={() => scrollToSection("video")}
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg bg-transparent"
            >
              <Play className="mr-2 w-5 h-5" />
              Посмотреть видео
            </Button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center">
            <Utensils className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="absolute bottom-20 right-10 animate-pulse">
          <div className="w-20 h-20 bg-green-400/20 rounded-full flex items-center justify-center">
            <Waves className="w-10 h-10 text-green-400" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">1.6M+</div>
              <div className="text-gray-600">Участников программы</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">342K+</div>
              <div className="text-gray-600">Активных партнеров</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-yellow-600">207</div>
              <div className="text-gray-600">Стран участников</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-purple-600">421K+</div>
              <div className="text-gray-600">Довольных путешественников</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800">Что включено</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Все бесплатно на борту</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Забудьте о дополнительных тратах - все необходимое для роскошного отдыха уже включено в стоимость
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section id="video" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-100 text-red-800">Видео о программе</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Посмотрите, как это работает</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Узнайте больше о программе InCruises и преимуществах участия из нашего подробного видео
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-900 to-blue-700">
              <iframe
                className="w-full h-full"
               src="https://www.youtube.com/embed/uBj0dRb-LnI?si=qezpmzX5GlcNsRyi" 
                title="InCruises - Программа участия"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>

              {/* Video overlay for loading state */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-blue-700/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="text-white text-center">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                  <p className="text-lg font-semibold">Смотреть видео</p>
                </div>
              </div>
            </div>

            {/* Video description */}
            <div className="mt-8 text-center">
              <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <Play className="w-5 h-5 text-blue-600" />
                  <span>5 минут</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Все преимущества</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <Ship className="w-5 h-5 text-blue-600" />
                  <span>Реальные отзывы</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="inclusions" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-800">Детали программы</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Что именно включено?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Подробный список всех услуг и удобств, которые вы получаете абсолютно бесплатно
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {inclusions.map((inclusion, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500"
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{inclusion.title}</h3>
                  <p className="text-gray-600 mb-4">{inclusion.description}</p>
                  <div className="space-y-2">
                    {inclusion.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Section */}
      <section id="program" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-yellow-100 text-yellow-800">Как это работает</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Простая программа участия</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Всего 4 простых шага отделяют вас от роскошных круизов с полным пансионом
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start mb-12 last:mb-0 relative">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-8 z-10">
                  {step.number}
                </div>
                <div className="flex-1 pt-4">
                  <h3 className="text-2xl font-semibold mb-2 text-gray-800">{step.title}</h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
                {index < steps.length - 1 && <div className="absolute left-10 top-20 w-0.5 h-12 bg-blue-200 z-0"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Сравните с обычным круизом</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-red-300">Обычный круиз</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span>Круиз на 7 дней</span>
                    <span>$2000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Напитки</span>
                    <span>+$300</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Экскурсии</span>
                    <span>+$400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wi-Fi</span>
                    <span>+$100</span>
                  </div>
                  <hr className="border-white/30" />
                  <div className="flex justify-between font-bold text-xl">
                    <span>Итого</span>
                    <span>$2800</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-green-300">InCruises</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span>Круиз на 7 дней</span>
                    <span className="text-green-300">Включено</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Напитки</span>
                    <span className="text-green-300">Включено</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Экскурсии</span>
                    <span className="text-green-300">Включено</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wi-Fi</span>
                    <span className="text-green-300">Включено</span>
                  </div>
                  <hr className="border-white/30" />
                  <div className="flex justify-between font-bold text-xl">
                    <span>Ваша доплата</span>
                    <span className="text-green-300">$0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Готовы к роскошному отдыху?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Свяжитесь со мной для получения подробной информации о программе InCruises
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-md mx-auto">
            <a
              href="https://t.me/your_telegram_username"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105"
              >
                <MessageCircle className="mr-3 w-6 h-6" />
                Написать в Telegram
              </Button>
            </a>

            <a
              href="https://wa.me/996555647964"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105"
              >
                <Phone className="mr-3 w-6 h-6" />
                Написать в WhatsApp
              </Button>
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-blue-200">
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2" />
              Все включено
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2" />
              Без скрытых доплат
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2" />
              207 стран
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Ship className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold">InCruises</span>
              </div>
              <p className="text-gray-400 mb-6">
                Делаем роскошные круизы доступными для всех. Все включено, никаких скрытых доплат.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/inCruises/" target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <Facebook className="w-5 h-5" />
                  </div>
                </a>
                <a href="https://www.instagram.com/incruises/" target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
                    <Instagram className="w-5 h-5" />
                  </div>
                </a>
                <a href="https://www.youtube.com/IncruisesOfficial" target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center">
                    <Youtube className="w-5 h-5" />
                  </div>
                </a>
                <a href="https://www.linkedin.com/company/ingroup-international/" target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                    <Linkedin className="w-5 h-5" />
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Что включено</h3>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Питание и напитки
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Развлечения
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Экскурсии
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Комфортные каюты
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Направления</h3>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Средиземное море
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Карибские острова
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Северная Европа
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Азия и Океания
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Контакты</h3>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center">
                  <a href="tel:+996555141717" className="flex items-center">
                    <Phone className="w-4 h-4 mr-3" />
                    +996 555 14 17 17
                  </a>
                </div>
                {/* <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-3" />
                  info@incruises.ru
                </div> */}
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-3" />
                  Бишкек, Кыргызстан
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 InCruises. Все права защищены. Путешествуйте с комфортом.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
