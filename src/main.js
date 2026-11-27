import './style.css'

document.querySelector('#app').innerHTML = `
  <header>
<div class="flex items-center justify-between px-6 py-5 md:px-16">
  <h1 class="text-3xl font-extrabold text-red-600">
    NETFLIX
  </h1>

  <button
  id="sign-in-button"
  class="rounded bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
>
  Sign In
</button>
</div>
  </header>

  <main>
<section class="relative flex min-h-[80vh] flex-col items-center justify-center bg-cover bg-center px-6 text-center text-white" style="background-image: url('./images/forest.jpg')">

  <div class="absolute inset-0 bg-black/60"></div>

  <div class="relative z-10 max-w-3xl">

    <h2 class="mb-5 text-4xl font-extrabold md:text-6xl">
      Unlimited movies, TV shows, and more.
    </h2>

    <p class="mb-5 text-lg md:text-xl">
      Watch anywhere. Cancel anytime.
    </p>

    <p class="mb-6 text-base">
      Ready to watch? Enter your email to create or restart your membership.
    </p>

    <div class="flex flex-col gap-3 sm:flex-row">
      <input
      id="email-input"
        type="email"
        placeholder="Email address"
        class="flex-1 rounded border border-gray-400 bg-black/60 px-4 py-4 text-white outline-none"
      />

      <button
      id="get-started-button"
       class="rounded bg-red-600 px-7 py-4 text-lg font-bold hover:bg-red-700">
        Get Started
      </button>
    </div>

  </div>
</section>
<section class="bg-black px-6 py-12 text-white md:px-16">

  <h2 class="mb-6 text-2xl font-bold md:text-3xl">
    Trending Now
  </h2>
  <div class="mb-4 flex justify-end gap-3">
  <button id="scroll-left" class="rounded-full bg-gray-800 px-4 py-2 text-white hover:bg-gray-600">
    &#10094;
  </button>

  <button id="scroll-right" class="rounded-full bg-gray-800 px-4 py-2 text-white hover:bg-gray-600">
    &#10095;
  </button>
</div>

  <div id="trending-row" class="flex gap-5 overflow-x-auto scroll-smooth pb-6">

    <img src="./images/p1.jpg" alt="Movie poster 1" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p2.jpg" alt="Movie poster 2" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p3.jpg" alt="Movie poster 3" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p4.jpg" alt="Movie poster 4" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p5.jpg" alt="Movie poster 5" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p6.jpg" alt="Movie poster 6" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p7.jpg" alt="Movie poster 7" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p8.jpg" alt="Movie poster 8" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p9.jpg" alt="Movie poster 9" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">
    <img src="./images/p10.jpg" alt="Movie poster 10" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">

  </div>

</section>
<section class="bg-black px-6 py-10 text-white md:px-16">

  <h2 class="mb-6 text-2xl font-bold md:text-3xl">
    Popular on Netflix
  </h2>

  <div class="mb-4 flex justify-end gap-3">
  <button id="popular-left" class="rounded-full bg-gray-800 px-4 py-2 text-white hover:bg-gray-600">
    &#10094;
  </button>

  <button id="popular-right" class="rounded-full bg-gray-800 px-4 py-2 text-white hover:bg-gray-600">
    &#10095;
  </button>
</div>

<div id="popular-row" class="flex gap-5 overflow-x-auto scroll-smooth pb-6">

    <img src="./images/p1.jpg" alt="Popular movie 1" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">

    <img src="./images/p2.jpg" alt="Popular movie 2" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">

    <img src="./images/p3.jpg" alt="Popular movie 3" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">

    <img src="./images/p4.jpg" alt="Popular movie 4" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">

    <img src="./images/p5.jpg" alt="Popular movie 5" class="w-36 shrink-0 rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10 md:w-52">

  </div>

</section>
<section class="bg-black px-6 py-12 text-white md:px-16">

  <h2 class="mb-6 text-2xl font-bold md:text-3xl">
    More Reasons to Join
  </h2>

  <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

    <div class="rounded-xl bg-gradient-to-br from-[#192247] to-[#210e17] p-6">
      <h3 class="mb-3 text-xl font-bold">Enjoy on your TV</h3>
      <p class="text-gray-300">
        Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV and more.
      </p>
    </div>

    <div class="rounded-xl bg-gradient-to-br from-[#192247] to-[#210e17] p-6">
      <h3 class="mb-3 text-xl font-bold">Download your shows</h3>
      <p class="text-gray-300">
        Save your favourites easily and always have something to watch.
      </p>
    </div>

    <div class="rounded-xl bg-gradient-to-br from-[#192247] to-[#210e17] p-6">
      <h3 class="mb-3 text-xl font-bold">Watch everywhere</h3>
      <p class="text-gray-300">
        Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.
      </p>
    </div>

    <div class="rounded-xl bg-gradient-to-br from-[#192247] to-[#210e17] p-6">
      <h3 class="mb-3 text-xl font-bold">Create profiles for kids</h3>
      <p class="text-gray-300">
        Give children their own space to enjoy family-friendly entertainment.
      </p>
    </div>

  </div>

</section>
<section class="bg-black px-6 py-12 text-white md:px-16">

  <h2 class="mb-6 text-2xl font-bold md:text-3xl">
    Frequently Asked Questions
  </h2>

  <div class="space-y-2">

    <div class="faq-item bg-[#2d2d2d]">
      <button class="faq-question flex w-full items-center justify-between p-6 text-left text-xl hover:bg-[#414141]">
        What is Netflix?
        <span class="text-3xl">+</span>
      </button>
      <div class="faq-answer hidden border-t border-black p-6 text-lg">
        Netflix is a streaming service that offers a wide variety of TV shows, movies, documentaries and more.
      </div>
    </div>

    <div class="faq-item bg-[#2d2d2d]">
      <button class="faq-question flex w-full items-center justify-between p-6 text-left text-xl hover:bg-[#414141]">
        How much does Netflix cost?
        <span class="text-3xl">+</span>
      </button>
      <div class="faq-answer hidden border-t border-black p-6 text-lg">
        Netflix offers different subscription plans at different prices.
      </div>
    </div>

    <div class="faq-item bg-[#2d2d2d]">
      <button class="faq-question flex w-full items-center justify-between p-6 text-left text-xl hover:bg-[#414141]">
        Where can I watch?
        <span class="text-3xl">+</span>
      </button>
      <div class="faq-answer hidden border-t border-black p-6 text-lg">
        You can watch Netflix on smartphones, tablets, computers, smart TVs and other supported devices.
      </div>
    </div>

    <div class="faq-item bg-[#2d2d2d]">
      <button class="faq-question flex w-full items-center justify-between p-6 text-left text-xl hover:bg-[#414141]">
        How do I cancel?
        <span class="text-3xl">+</span>
      </button>
      <div class="faq-answer hidden border-t border-black p-6 text-lg">
        You can cancel your membership online through your account settings.
      </div>
    </div>

  </div>

</section>
  </main>
  <footer class="bg-black px-6 py-12 text-gray-400 md:px-16">

  <p class="mb-8">
    Questions? Call <a href="#" class="underline">000-800-919-1694</a>
  </p>

  <div class="grid grid-cols-2 gap-6 text-sm md:grid-cols-4">

    <div class="flex flex-col gap-4">
      <a href="#" class="underline">FAQ</a>
      <a href="#" class="underline">Investor Relations</a>
      <a href="#" class="underline">Privacy</a>
      <a href="#" class="underline">Speed Test</a>
    </div>

    <div class="flex flex-col gap-4">
      <a href="#" class="underline">Help Centre</a>
      <a href="#" class="underline">Jobs</a>
      <a href="#" class="underline">Cookie Preferences</a>
      <a href="#" class="underline">Legal Notices</a>
    </div>

    <div class="flex flex-col gap-4">
      <a href="#" class="underline">Account</a>
      <a href="#" class="underline">Ways to Watch</a>
      <a href="#" class="underline">Corporate Information</a>
      <a href="#" class="underline">Only on Netflix</a>
    </div>

    <div class="flex flex-col gap-4">
      <a href="#" class="underline">Media Centre</a>
      <a href="#" class="underline">Terms of Use</a>
      <a href="#" class="underline">Contact Us</a>
    </div>

  </div>

  <p class="mt-10 text-sm">Netflix Nigeria</p>
  <p class="mt-6 border-t border-gray-700 pt-6 text-sm">
  &copy; 2026 Ndayeobong Obot. All rights reserved.
</p>

</footer>

  
  <div id="sign-in-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/80 px-4">

  <div class="relative w-full max-w-md rounded-lg bg-black p-8 text-white">

    <button id="close-modal" class="absolute right-5 top-4 text-3xl text-gray-400 hover:text-white">
      &times;
    </button>

    <h2 class="mb-8 text-3xl font-bold">Sign In</h2>

    <form id="sign-in-form" class="flex flex-col gap-5">

      <input
        type="email"
        placeholder="Email or phone number"
        required
        class="rounded border border-gray-500 bg-[#333] px-4 py-4 text-white outline-none focus:border-white"
      />

      <input
        type="password"
        placeholder="Password"
        required
        class="rounded border border-gray-500 bg-[#333] px-4 py-4 text-white outline-none focus:border-white"
      />

      <button
        type="submit"
        class="rounded bg-red-600 py-3 font-bold hover:bg-red-700"
      >
        Sign In
      </button>

      <label class="flex items-center gap-2 text-sm text-gray-400">
        <input type="checkbox" />
        Remember me
      </label>

    </form>

    <p class="mt-8 text-sm text-gray-400">
      New to Netflix?
      <span class="font-semibold text-white">Sign up now.</span>
    </p>

  </div>

</div>
`
const trendingRow = document.querySelector('#trending-row')

const leftButton = document.querySelector('#scroll-left')
const rightButton = document.querySelector('#scroll-right')

rightButton.addEventListener('click', () => {
  trendingRow.scrollBy({
    left: 400,
    behavior: 'smooth'
  })
})

leftButton.addEventListener('click', () => {

  trendingRow.scrollBy({
    left: -400,
    behavior: 'smooth'
  })
})
const popularRow = document.querySelector('#popular-row')

const popularLeft = document.querySelector('#popular-left')
const popularRight = document.querySelector('#popular-right')

popularRight.addEventListener('click', () => {
  popularRow.scrollBy({
    left: 400,
    behavior: 'smooth'
  })
})

popularLeft.addEventListener('click', () => {
  popularRow.scrollBy({
    left: -400,
    behavior: 'smooth'
  })
})
const faqQuestions = document.querySelectorAll('.faq-question')

faqQuestions.forEach((question) => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling
    const icon = question.querySelector('span')

    answer.classList.toggle('hidden')

    if (answer.classList.contains('hidden')) {
      icon.textContent = '+'
    } else {
      icon.textContent = '×'
    }
  })
})
const emailInput = document.querySelector('#email-input')
const getStartedButton = document.querySelector('#get-started-button')
getStartedButton.addEventListener('click', () => {
  const email = emailInput.value.trim()

  if (email === '') {
    alert('Please enter your email address.')
  } else if (!emailInput.checkValidity()) {
    alert('Please enter a valid email address.')
  } else {
    alert(`Welcome! Your email address is ${email}.`)
  }
})
const signInButton = document.querySelector('#sign-in-button')
const signInModal = document.querySelector('#sign-in-modal')
const closeModal = document.querySelector('#close-modal')

signInButton.addEventListener('click', () => {
  signInModal.classList.remove('hidden')
  signInModal.classList.add('flex')
})

closeModal.addEventListener('click', () => {
  signInModal.classList.add('hidden')
  signInModal.classList.remove('flex')
})
const signInForm = document.querySelector('#sign-in-form')

signInForm.addEventListener('submit', (event) => {
  event.preventDefault()

  alert('Sign-in functionality will be available soon!')

  signInModal.classList.add('hidden')
  signInModal.classList.remove('flex')
})
signInModal.addEventListener('click', (event) => {
  if (event.target === signInModal) {
    signInModal.classList.add('hidden')
    signInModal.classList.remove('flex')
  }
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    signInModal.classList.add('hidden')
    signInModal.classList.remove('flex')
  }
})