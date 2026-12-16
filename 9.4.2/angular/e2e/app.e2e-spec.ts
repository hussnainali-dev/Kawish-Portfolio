import { KawishPortfolioTemplatePage } from './app.po';

describe('KawishPortfolio App', function() {
  let page: KawishPortfolioTemplatePage;

  beforeEach(() => {
    page = new KawishPortfolioTemplatePage();
  });

  it('should display message saying app works', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('app works!');
  });
});
