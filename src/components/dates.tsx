import reactionImg from '../assets/images/icon-reaction.svg';
import memoryImg from '../assets/images/icon-memory.svg';
import verbalImg from '../assets/images/icon-verbal.svg';
import visualImg from '../assets/images/icon-visual.svg';


export let dates =  [
    {
        category: 'Reaction',
        score: 80,
        icon: reactionImg,
        id:1,
        color: 'hsl(0, 100%, 67%)',
        back_color: 'hsla(0, 100%, 67%, 0.05)'
    },
    {
        category: 'Memory',
        score: 92,
        icon: memoryImg,
        id:2,
        color: 'hsl(39, 100%, 56%)',
        back_color: 'hsl(39, 100%, 56%, 0.05)'
    },
    {
        category: 'Verbal',
        score: 61,
        icon: verbalImg,
        id:3,
        color: 'hsl(166, 100%, 37%)',
        back_color: 'hsl(166, 100%, 37%, 0.05)'
    },
    {
        category: 'Visual',
        score: 72,
        icon: visualImg,
        id:4,
        color: 'hsl(234, 85%, 45%)',
        back_color: 'hsl(234, 85%, 45%, 0.05)'
    }
]