#Macro Counter

A React app that tracks grams of protein, carbs and veggies eaten today. Each tap adds 5g (a right amount, 3g seemed too little).

## Run it locally

```bash
npm install
npm run dev
```

## Requirements checklist

- **Multiple components:** `Button`, `Statistics`, `StatisticLine` (in `src/components/`)
- **useState:** `protein`, `carbs`, `veggies` in `App.jsx`
- **Props:** the three counts are passed to `<Statistics />`, which passes the grams to `<StatisticLine />`
- **Handlers in parent:** `addProtein`, `addCarbs`, `addVeggies` are defined in `App` and passed to `<Button handleClick={...} />`
- **Conditional rendering:** `Statistics` shows "Nothing logged yet today." when the total is 0
