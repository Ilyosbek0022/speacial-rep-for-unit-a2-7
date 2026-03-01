import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Choose the correct alternatives.',
    questions: [
      { id: 'g1-1', type: 'choice', instruction: '1 [blank] there any vegetables in the fridge?', options: ['Are', 'Is'], correctAnswers: ['Are'], isExample: true },
      { id: 'g1-2', type: 'choice', instruction: '2 There’s [blank] more rice if you want it.', options: ['some', 'any'], correctAnswers: ['some'] },
      { id: 'g1-3', type: 'choice', instruction: '3 There are [blank] beans in the salad.', options: ['a lot of', 'any'], correctAnswers: ['a lot of'] },
      { id: 'g1-4', type: 'choice', instruction: '4 We haven’t got [blank] eggs for breakfast.', options: ['any', 'some'], correctAnswers: ['any'] },
      { id: 'g1-5', type: 'choice', instruction: '5 [blank] there any frozen food?', options: ['Is', 'Are'], correctAnswers: ['Is'] },
      { id: 'g1-6', type: 'choice', instruction: '6 There [blank] any sweets left.', options: ['isn’t', 'aren’t'], correctAnswers: ['aren’t'] },
      { id: 'g1-7', type: 'choice', instruction: '7 Fresh vegetables [blank] lovely.', options: ['is', 'are'], correctAnswers: ['are'] },
      { id: 'g1-8', type: 'choice', instruction: '8 There’s [blank] coffee in the kitchen.', options: ['lots', 'lot'], correctAnswers: ['lots'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Complete the conversation with the words in the box.',
    options: ['a few', 'a little', 'a lot of', 'any', 'many', 'much', 'none'],
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: 'A: How 1 [blank] cakes do we have?', correctAnswers: ['many'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: 'B: 2 [blank]. We ate them yesterday.', correctAnswers: ['None'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: 'A: OK. How 3 [blank] pasta is there?', correctAnswers: ['much'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: 'B: There’s 4 [blank], but we need to buy some more.', correctAnswers: ['a little'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: 'A: Have we got 5 [blank] bread?', correctAnswers: ['any'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: 'B: Yes, we have. But there are only 6 [blank] eggs left.', correctAnswers: ['a few'] },
      { id: 'g2-7', type: 'fill', instruction: '', text: 'A: Let’s buy more. How many apples do we have?\nB: There are 7 [blank] apples. We don’t need to buy any.', correctAnswers: ['a lot of'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Complete the sentences with the comparative form of the adjectives in brackets.',
    questions: [
      { id: 'g3-1', type: 'fill', instruction: '', text: '1 Paris is [blank] (small) than London.', correctAnswers: ['smaller'], isExample: true },
      { id: 'g3-2', type: 'fill', instruction: '', text: '2 Joe is [blank] (healthy) than Andrew.', correctAnswers: ['healthier'] },
      { id: 'g3-3', type: 'fill', instruction: '', text: '3 This sofa is [blank] (comfortable) than that one.', correctAnswers: ['more comfortable'] },
      { id: 'g3-4', type: 'fill', instruction: '', text: '4 My father’s cooking is [blank] (good) than mine.', correctAnswers: ['better'] },
      { id: 'g3-5', type: 'fill', instruction: '', text: '5 I think Café Venetto is [blank] (nice) than The Bluebird Café.', correctAnswers: ['nicer'] },
      { id: 'g3-6', type: 'fill', instruction: '', text: '6 Italian restaurants are [blank] (popular) than French restaurants.', correctAnswers: ['more popular'] },
      { id: 'g3-7', type: 'fill', instruction: '', text: '7 This shop is [blank] (busy) in the morning than the afternoon.', correctAnswers: ['busier'] },
      { id: 'g3-8', type: 'fill', instruction: '', text: '8 Food from the market is [blank] (fresh) than supermarket food.', correctAnswers: ['fresher'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Choose the correct alternatives.',
    questions: [
      { id: 'v4-1', type: 'choice', instruction: '1 Hannah drinks [blank] in the morning.', options: ['coffee', 'pasta'], correctAnswers: ['coffee'], isExample: true },
      { id: 'v4-2', type: 'choice', instruction: '2 I like to eat [blank] for lunch.', options: ['salad', 'juice'], correctAnswers: ['salad'] },
      { id: 'v4-3', type: 'choice', instruction: '3 My doctor says I need to eat more [blank] to be healthy.', options: ['vegetables', 'ice cream'], correctAnswers: ['vegetables'] },
      { id: 'v4-4', type: 'choice', instruction: '4 Carrie doesn’t like [blank] like cola or lemonade.', options: ['tea', 'soft drinks'], correctAnswers: ['soft drinks'] },
      { id: 'v4-5', type: 'choice', instruction: '5 Our children prefer [blank] – all the bad foods!', options: ['ice cream, cakes and sweets', 'fish'], correctAnswers: ['ice cream, cakes and sweets'] },
      { id: 'v4-6', type: 'choice', instruction: '6 Cathy drinks coffee with [blank] and sugar.', options: ['milk', 'juice'], correctAnswers: ['milk'] },
      { id: 'v4-7', type: 'choice', instruction: '7 Apples and bananas are types of [blank].', options: ['meat', 'fruit'], correctAnswers: ['fruit'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Match containers 1–7 to food and drink items a–g.',
    options: ['a cola', 'b beans', 'c water', 'd chocolate', 'e tea', 'f coffee', 'g eggs'],
    questions: [
      { id: 'v5-1', type: 'choice', instruction: '1 bottle', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['c'], isExample: true },
      { id: 'v5-2', type: 'choice', instruction: '2 can', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['a'] },
      { id: 'v5-3', type: 'choice', instruction: '3 box', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['g'] },
      { id: 'v5-4', type: 'choice', instruction: '4 jar', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['f'] },
      { id: 'v5-5', type: 'choice', instruction: '5 cup', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['e'] },
      { id: 'v5-6', type: 'choice', instruction: '6 bar', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['d'] },
      { id: 'v5-7', type: 'choice', instruction: '7 tin', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['b'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Complete the sentences with the correct adjective. The first letter is given.',
    questions: [
      { id: 'v6-1', type: 'fill', instruction: '', text: '1 The meal is £15.00. It’s too e[blank] for me.', correctAnswers: ['xpensive'], isExample: true },
      { id: 'v6-2', type: 'fill', instruction: '', text: '2 Café Roma is very p[blank] with young people, not families.', correctAnswers: ['opular'] },
      { id: 'v6-3', type: 'fill', instruction: '', text: '3 That café is so n[blank]. They play music and TV all the time.', correctAnswers: ['oisy'] },
      { id: 'v6-4', type: 'fill', instruction: '', text: '4 Lots of people go to the new café, Belle Vue. It’s always c[blank].', correctAnswers: ['rowded'] },
      { id: 'v6-5', type: 'fill', instruction: '', text: '5 All the food is f[blank] here – nothing is frozen.', correctAnswers: ['resh'] },
      { id: 'v6-6', type: 'fill', instruction: '', text: '6 There aren’t many windows in this café... it’s d[blank].', correctAnswers: ['ark'] },
      { id: 'v6-7', type: 'fill', instruction: '', text: '7 We didn’t like the new restaurant because the seats weren’t c[blank].', correctAnswers: ['omfortable'] },
      { id: 'v6-8', type: 'fill', instruction: '', text: '8 That restaurant looks old. I prefer m[blank] places.', correctAnswers: ['odern'] },
      { id: 'v6-9', type: 'fill', instruction: '', text: '9 The restaurant has very large windows so it’s quite b[blank] inside.', correctAnswers: ['right'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Number the conversation in the correct order.',
    questions: [
      { id: 'f7-1', type: 'fill', instruction: '', text: 'Can I help? Order: [blank]', correctAnswers: ['1'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: 'I’d like this sandwich, please. Order: [blank]', correctAnswers: ['2'] },
      { id: 'f7-3', type: 'fill', instruction: '', text: 'Eat in or take out? Order: [blank]', correctAnswers: ['3'] },
      { id: 'f7-4', type: 'fill', instruction: '', text: 'Eat in, please. Order: [blank]', correctAnswers: ['4'] },
      { id: 'f7-5', type: 'fill', instruction: '', text: 'Any hot drinks with the sandwich? Order: [blank]', correctAnswers: ['5'] },
      { id: 'f7-6', type: 'fill', instruction: '', text: 'I’ll have a tea, please. Order: [blank]', correctAnswers: ['6'] },
      { id: 'f7-7', type: 'fill', instruction: '', text: 'Sure. Anything else? Order: [blank]', correctAnswers: ['7'], isExample: true },
      { id: 'f7-8', type: 'fill', instruction: '', text: 'No thanks. How much is that? Order: [blank]', correctAnswers: ['8'] },
      { id: 'f7-9', type: 'fill', instruction: '', text: 'It’s £7.25. Order: [blank]', correctAnswers: ['9'] },
      { id: 'f7-10', type: 'fill', instruction: '', text: 'Can I pay by card? Order: [blank]', correctAnswers: ['10'] },
      { id: 'f7-11', type: 'fill', instruction: '', text: 'Yes, of course. Take a seat and I’ll bring it over. Order: [blank]', correctAnswers: ['11'] },
      { id: 'f7-12', type: 'fill', instruction: '', text: 'OK. Thank you. Order: [blank]', correctAnswers: ['12'] },
    ]
  }
];
