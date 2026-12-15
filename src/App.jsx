import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import {About,Experience,Stack,Contact} from './components/Sections';
import Motion from './components/Motion';
import {site} from './data/site';
export default function App(){return <><a className="skip-link" href="#main">{site.labels.skip}</a><div id="top"/><Nav/><main id="main"><Hero/><Work/><About/><Experience/><Stack/><Contact/></main><Motion/></>}
