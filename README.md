Key warning in react
// not using keys(not acceptable) <<<< index as keys <<<<<< unique id(best practice)

Two type of Export/Import
- Default Export/Import
- Name Export/Import


# React Hooks
(Normal js utility functions)
- useState() => is use to create state variable
             => always create this state variable on top inside component
             => dont create this state variable in condtions like if conditions, loops.
- useEffect() => is called after render of the component


React use reconsciliation algorithm. is also know as react fiber.
virtual dom is a represent of actual dom. virtual DOM is nothing but react elements


# Redux toolkit
    - Install @reduxjs/toolkit and react-redux
    - Build our own store
    - connect our store to our app
    - will create Slice (cartSlice)
    - will create dispatch(action)
    - read data using selector


# Type of testing for developers
    - Unit testing =>testing one unit or react component in isolation
    - Integration testing
    - End to End testing(E2E)