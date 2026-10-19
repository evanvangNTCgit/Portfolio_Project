const { getAFunFact } = require("../../../exports/FunFactFetch");

describe("Fun fact fetch should return a fun fact, regardless of failure.", () => {
  
    afterEach(() => {
        global.navigator.onLine = false;
    })
  
    it("Returns a fun fact", async () => {
    // Arrange
    let funfact;

    // Act
    global.navigator.onLine = true;
    funfact = await getAFunFact();

    // Assert
    expect(typeof funfact).toBe("string");
  });

  fit('Returns a fun fact offline aswell', async() => {
        // Arrange
    let funfact;

    // Act
    global.navigator.onLine = false;
    funfact = await getAFunFact();

    // Assert
    expect(funfact).toBe("Evan is a fan of the GreenBay Packers");
  })
});
