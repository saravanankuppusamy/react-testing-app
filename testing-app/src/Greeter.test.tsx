import { describe, expect, it } from 'vitest'
import Greeter from './Greeter'

describe('Test the Greeter Class', () => {
    it('provides a greeting', () => {
        const greeter = new Greeter('John Doe');
        const greeting = greeter.getGreeting();
        expect(greeting).toBe('Hello, John Doe')
    });

    it('provides a default greeting', () => {
        const greeter = new Greeter();
        const greeting = greeter.getGreeting();
        expect(greeting).toBe('Hello, Anonymous')
    });
    it('Can generate a greeting asynchronously', async () => {
        const greeter = new Greeter('Ada Lovelace');
        const greeting = await greeter.getGreetingAsync();
        expect(greeting).toBe('Hello, Ada Lovelace');
    })
})

