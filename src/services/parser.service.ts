import ejs from "ejs";

export const parseString = (templateString: string, data: object) => {
      const body = ejs.render(templateString, data);
     return body;
}