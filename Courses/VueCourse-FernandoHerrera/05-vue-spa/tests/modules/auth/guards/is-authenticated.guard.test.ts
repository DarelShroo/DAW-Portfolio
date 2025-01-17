import isAuthenticatedGuard from "@/modules/auth/guards/is-authenticated.guard"
import type { RouteLocationNormalized } from "vue-router"

describe('is-authenticated.guard', () => {

    const to: RouteLocationNormalized = {
        matched: [],
        fullPath: '',
        query: {},
        hash: '',
        redirectedFrom: undefined,
        path: 'home-screen',
        params: {},
        meta: {},
    }

    const from: any = {}
    const next = vi.fn() 

    beforeEach(() => {
        localStorage.clear()
    })

    it('should if not authenticated', async () => {
        await isAuthenticatedGuard(to, from, next)

        expect(next).toHaveBeenCalledWith({
            name: 'login'
        })
    })

    it('should called localstorage set item', async () => {
        await isAuthenticatedGuard(to, from, next)

        const lastPath = localStorage.getItem('lastPath')

        expect(lastPath).toBe(to.path)
    })

    it('should block if not authenticated with spies', async () => {
        const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')

        await isAuthenticatedGuard(to, from, next)

        expect(setItemSpy).toHaveBeenCalledWith('lastPath', to.path)
    })

    it('should pass if authenticated', async () => {        
        vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('ABC-123456')

        await isAuthenticatedGuard(to, from, next)

        expect(next).toHaveBeenCalledWith()
    })
})