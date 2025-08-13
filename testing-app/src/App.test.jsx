import { describe, expect, it } from 'vitest'
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from './App';

describe("App Component Tests", () => {
    //it('App renders', () => {
     //   render(<App />);
        //expect(screen.getByText(/count/i)).toBeInTheDocument()
    //})

    it('Renders two message elements', () => {
        cleanup();
        render(<App />);
        const messageElements = screen.getAllByText(/message:/i);
        expect(messageElements.length).toBe(2);
    });

    it('has a GreetingComponent', () => {
        cleanup();
        render(<App />);
        const greetingComponent = screen.getByText(/Anonymous/i);
        expect(greetingComponent).toBeInTheDocument();
    })

    it('changing the input updates the message', () => {
        cleanup();
        render(<App />);
        const input = screen.getByLabelText(/user name/i);
        fireEvent.change(input, { target: { value: 'Ada Lovelace ' } });
        const message1 = screen.getByText(/Hello, Ada Lovelace/i);
        expect(message1).toBeInTheDocument();
        const clearButton = screen.getByText(/clear/i);
        fireEvent.click(clearButton);
        const message2 = screen.getByText(/Hello, Anonymous/i);
        expect(message2).toBeInTheDocument();
    })
})