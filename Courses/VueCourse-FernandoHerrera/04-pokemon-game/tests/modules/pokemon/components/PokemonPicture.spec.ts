import {mount} from '@vue/test-utils'
import PokemonPicture from '@/modules/pokemon/components/PokemonPicture.vue'

describe('<POkemonPicture />', () => {
    const pokemonId = 25;
    const imgSource = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemonId}.svg`

    test('should render the hidden image when showPokemon prop is false', () => {

        const wrapper = mount(PokemonPicture, {
            props: {pokemonId, showPokemon: false}
        })

        const image = wrapper.find('img')

        expect(image.exists()).toBeTruthy()
        expect(image.attributes('src')).toBe(imgSource)

        const attributes = image.attributes()
        expect(attributes).toEqual(
            expect.objectContaining({
                class: 'brightness-0 h-[200px]',
                src: imgSource
            })
        )
    })

    test('should render the image when showPokemon prop is true', () => {
        const wrapper = mount(PokemonPicture, {
            props: {pokemonId, showPokemon: true}
        })

        const image = wrapper.find('img')

        expect(image.exists()).toBeTruthy()
        expect(image.attributes('src')).toBe(imgSource)

        const attributes = image.attributes()
        expect(attributes).toEqual(
            expect.objectContaining({
                alt: 'Pokemon image', 
                class: 'fade-in h-[200px]',
                src: imgSource
            })
        )
    })
})