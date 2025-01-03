import ChatMessages from "@/components/chat/ChatMessages.vue";
import type { ChatMessage } from "@/components/interfaces/chat-message.interface";
import { mount } from "@vue/test-utils";
import { describe, test, expect, vi } from 'vitest';

const messages: ChatMessage[] = [
    {id: 1, message: 'Hola', itsMine: true},
    {id: 2, message: 'Mundo', itsMine: false, image: 'https://pruebita.jpg'},
]

describe('<ChatMessages />', () => {
    const wrapper = mount(ChatMessages, {
        props: {messages}
    })
    test('renders chat messages correctly', () => {
        const chatBubbles = wrapper.findAllComponents({name: 'ChatBubble'})
        expect(chatBubbles.length).toBe(messages.length)
    })

    test('scrolls down to be the bottom afgter messages update', async() => {
        await wrapper.setProps({
            messages: [...messages, {id: 3, message: 'Hey', itsMine: true}]
        })

        const scrollToMock = vi.fn()

        const chatRef = wrapper.vm.$refs.chatRef as HTMLDivElement
        chatRef.scrollTo = scrollToMock

        await new Promise ( r => setTimeout(r, 150))

        expect (scrollToMock).toHaveBeenCalledTimes(1)

        expect (scrollToMock).toHaveBeenCalledWith({
            behavior: 'smooth',
            top: expect.any(Number)
        })
    })
})