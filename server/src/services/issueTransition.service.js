const { VALID_TRANSITIONS } = require("../config/constants");

const isValidTransition = (currentState, nextState) => {
  return VALID_TRANSITIONS[currentState]?.includes(nextState);
};

module.exports = { isValidTransition };
