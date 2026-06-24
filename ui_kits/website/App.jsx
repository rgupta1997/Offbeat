/* App.jsx — top-level shell, viewport toggle, simple router. */
function App() {
  const [viewport, setViewport] = React.useState('desktop'); // 'desktop' | 'mobile'
  const [route, setRouteRaw] = React.useState('home');
  const isMobile = viewport === 'mobile';

  const setRoute = (r) => {
    setRouteRaw(r);
    requestAnimationFrame(() => {
      const v = document.querySelector('.viewport');
      if (v) v.scrollTop = 0;
    });
  };

  const Page = ({
    home: HomePage,
    individuals: IndividualsPage,
    insurers: InsurersPage,
    about: AboutPage,
    contact: ContactPage,
  })[route] || HomePage;

  return React.createElement(React.Fragment, null,
    // Outer chrome toggle
    React.createElement('div', { className: 'os-chrome' },
      React.createElement('span', { className: 'label' }, 'Viewport'),
      React.createElement('button', {
        className: viewport === 'desktop' ? 'active' : '',
        onClick: () => setViewport('desktop'),
      }, 'Desktop'),
      React.createElement('button', {
        className: viewport === 'mobile' ? 'active' : '',
        onClick: () => setViewport('mobile'),
      }, 'Mobile'),
      React.createElement('span', { style: { width: 1, height: 20, background: 'rgba(0,0,0,0.08)' } }),
      React.createElement('span', { className: 'label' }, 'Page'),
      ['home','individuals','insurers','about','contact'].map(r => React.createElement('button', {
        key: r,
        className: route === r ? 'active' : '',
        onClick: () => setRoute(r),
      }, r.charAt(0).toUpperCase() + r.slice(1)))
    ),

    // Stage / viewport
    React.createElement('div', { className: 'stage' },
      React.createElement('div', {
        className: 'viewport' + (isMobile ? ' mobile' : ''),
        style: { overflow: 'auto', maxHeight: isMobile ? 'calc(100vh - 120px)' : 'calc(100vh - 96px)' },
      },
        React.createElement(Header, { route, setRoute, isMobile }),
        React.createElement(Page, { isMobile, setRoute }),
        React.createElement(Footer, { isMobile, setRoute }),
        React.createElement(WhatsAppFAB, { isMobile })
      )
    )
  );
}

window.App = App;
