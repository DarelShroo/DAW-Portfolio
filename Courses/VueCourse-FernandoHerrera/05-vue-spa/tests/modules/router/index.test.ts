import App from "@/App.vue"
import router from "@/router"
import { mount } from "@vue/test-utils"
import type { RouteLocationNormalized } from "vue-router"

describe('Router', () => {

    const wrapper = mount(App, {
        global: {
            plugins: [router]
        }
    })

    it('renders HomePage when visiting /', async () => {
        await router.push('/')
        await router.isReady()
        expect(wrapper.html()).toContain('Bienvenido a nuestro sitio web')
    })

    it('renders Features when visiting /features', async () => {
        await router.replace('/features')
        await router.isReady()
        expect(wrapper.html()).toContain('Master Cleanse Reliac Heirloom')
    })

    it('renders Pricing when visiting /pricing', async () => {
        await router.replace('/pricing')
        await router.isReady()
        expect(wrapper.html()).toContain('Flexible')
    })

    it('renders Contact when visiting /contact', async () => {
        await router.replace('/contact')
        await router.isReady()
        expect(wrapper.html()).toContain('Post-ironic portland shabby chic echo park, banjo fashion axe')
    })

    it('renders LoginPage when visiting /pokemon/:id with no authentication', async () => {
        localStorage.clear()
        await router.replace('/pokemon/151')
        await router.isReady()

        expect(wrapper.find('h1').text()).toContain('Login')
    })

    it('renders PokemonPage when visiting /pokemon/:id with authentication', async () => {
        localStorage.setItem('userId', 'ABC-1234')
        await router.replace('/pokemon/151')
        await router.isReady()

        expect(wrapper.find('h1').text()).toContain('Pokémon #151')
        expect(wrapper.find('main').find('img').attributes('src')).toContain('https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/151.svg')
    })

    it('should convert the segment into numbers', async () => {
        const route: RouteLocationNormalized = {
            matched: [],
            fullPath: '/pokemon/2',
            query: {},
            hash: '',
            redirectedFrom: undefined,
            name: undefined,
            path: '',
            params: {id: '2'},
            meta: {},
        }
        const pokemonRoute = router.getRoutes().find((route) => route.name === 'pokemon')

        const { id } = (pokemonRoute?.props as any).default(route)
        expect(pokemonRoute).toBeTruthy()
        expect(id).toBe(2)
    })

    it('should return default value if argument is not a number the segment into numbers', async () => {
        const route: any = {
            fullPath: '/pokemon/2',
            params: {id: '2abc'},
        }
        const pokemonRoute = router.getRoutes().find((route) => route.name === 'pokemon')

        const { id } = (pokemonRoute?.props as any).default(route)
        expect(pokemonRoute).toBeTruthy()
        expect(id).toBe(1)
    })
})