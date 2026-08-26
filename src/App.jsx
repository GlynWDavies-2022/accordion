import { useState } from 'react';
import './App.css';

const faqs = [
    {
        title: 'Where are these chairs assembled?',
        text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus.',
    },
    {
        title: 'How long do I have to return my chair?',
        text: 'Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus.',
    },
    {
        title: 'Do you ship to countries outside the EU?',
        text: 'Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!',
    },
];

function App() {
    return (
        <div className='app'>
            <Accordion data={faqs} />
        </div>
    );
}

function Accordion({ data }) {
    const [currentOpen, setCurrentOpen] = useState(1);
    return (
        <div className='accordion'>
            {data.map((item, i) => {
                return (
                    <AccordionItem currentOpen={currentOpen} onOpen={setCurrentOpen} num={i} title={item.title} key={i}>
                        {item.title}
                        {item.text}
                    </AccordionItem>
                );
            })}
            <AccordionItem
                currentOpen={currentOpen}
                onOpen={setCurrentOpen}
                num={99}
                title='What does it cost?'
                key='99'>
                <ul>
                    <li>$50 dollars for the first one</li>
                    <li>$25 for each one thereafter</li>
                </ul>
            </AccordionItem>
        </div>
    );
}

function AccordionItem({ num, title, currentOpen, onOpen, children }) {
    const isOpen = num === currentOpen;
    function handleToggle() {
        onOpen(isOpen ? null : num);
    }
    return (
        <div className={`item ${isOpen ? 'open' : ''}`} onClick={handleToggle}>
            <p className='number'>{num}</p>
            <p className='title'>{title}</p>
            <p className='icon'>{isOpen ? '➖' : '➕'}</p>
            {isOpen && <div className='content-box'>{children}</div>}
        </div>
    );
}

export default App;

