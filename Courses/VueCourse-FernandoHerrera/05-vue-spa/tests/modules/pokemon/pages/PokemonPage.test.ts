import PokemonPage from "@/modules/pokemon/pages/PokemonPage.vue"
import { mount, RouterLinkStub } from "@vue/test-utils"

describe('<PokemonPage>', () => {
    const wrapper = mount(PokemonPage, {
        props: {
            id: 25
        }, 
        global: {
            stubs: {
                RouterLink: RouterLinkStub
            }
        }
    })

    it('should be render correctly', () => {
        expect(wrapper.find('h1').exists()).toBeTruthy()
        expect(wrapper.find('img').attributes('src')).toBe(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/25.svg`)

    })

    it('should redirect to the next pokemon', () => {
        const routerLink = wrapper.findComponent(RouterLinkStub)
        expect(routerLink.props().to).toEqual({ name: 'pokemon', params: { id: 26 } }) 
    })
})