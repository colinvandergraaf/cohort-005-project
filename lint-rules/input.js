// Request input is untrusted, and Number() turns garbage into a number that
// passes for valid: Number("") is 0, Number("1e3") is 1000. Route parameters,
// form data and search parameters go through a zod schema instead (see
// "Parse untrusted input with a schema, at the edge" in CODING_STANDARDS.md).

const COERCIONS = new Set(["Number", "parseInt", "parseFloat"]);
const INPUT_GETTERS = new Set(["formData", "searchParams", "form"]);

const isCoercion = (callee) =>
  callee.type === "Identifier" && COERCIONS.has(callee.name);

// params.lessonId, params["lessonId"]
const isParam = (node) =>
  node.type === "MemberExpression" &&
  node.object.type === "Identifier" &&
  node.object.name === "params";

// formData.get("x"), url.searchParams.get("x")
const isInputGet = (node) => {
  if (node.type !== "CallExpression") return false;
  const { callee } = node;
  if (callee.type !== "MemberExpression" || callee.computed) return false;
  if (callee.property.name !== "get") return false;
  const owner = callee.object;
  const name =
    owner.type === "Identifier"
      ? owner.name
      : owner.type === "MemberExpression" && !owner.computed
        ? owner.property.name
        : null;
  return INPUT_GETTERS.has(name);
};

// Look through `?? "1"`, `!`, `as string` and `?.` to the value underneath.
const unwrap = (node) => {
  if (node?.type === "LogicalExpression") return unwrap(node.left);
  if (
    node?.type === "TSNonNullExpression" ||
    node?.type === "TSAsExpression" ||
    node?.type === "ChainExpression"
  )
    return unwrap(node.expression);
  return node;
};

const isRequestInput = (input) => {
  const node = unwrap(input);
  return Boolean(node) && (isParam(node) || isInputGet(node));
};

const noNumberCoercion = {
  meta: {
    type: "problem",
    messages: {
      coercion:
        'Parse request input with a zod schema (z.coerce.number().int().positive()) instead of coercing it with {{name}}: Number("") is 0, and it passes for a real id.',
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        if (!isCoercion(node.callee)) return;
        if (!isRequestInput(node.arguments[0])) return;
        context.report({
          node,
          messageId: "coercion",
          data: { name: `${node.callee.name}()` },
        });
      },
      UnaryExpression(node) {
        if (node.operator !== "+" || !isRequestInput(node.argument)) return;
        context.report({
          node,
          messageId: "coercion",
          data: { name: "unary +" },
        });
      },
    };
  },
};

export default {
  meta: { name: "input" },
  rules: { "no-number-coercion": noNumberCoercion },
};
