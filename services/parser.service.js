import ejs from "ejs";

export const parseString = (templateString, data) => {
      const body = ejs.render(templateString, data);
     return body;
}