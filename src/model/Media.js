
/** Una  classe che rappresenta un item multimediale */
export class Media {
  title = '';
  description = '';
  image = '';
  category = '';
  year = null;

  constructor(data = {}) {
    Object.assign(this, data);
  }
}