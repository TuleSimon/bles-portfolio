import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout, Hero, About, Jobs, Featured, Projects, Contact } from '@components';
import { getDeviceAndLocation, sendDeviceDetails } from '../utils/device';

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

const IndexPage = ({ location }) => {
  useEffect(() => {
    // Gatsby SSR guard
    if (typeof window === 'undefined') {
      return;
    }

    (async () => {
      const data = await getDeviceAndLocation();
      if (data) {
        await sendDeviceDetails(data);
      }
    })();
  }, []);

  return (
    <Layout location={location}>
      <StyledMainContainer className="fillHeight">
        <Hero />
        <About />
        <Jobs />
        <Featured />
        <Projects />
        <Contact />
      </StyledMainContainer>
    </Layout>
  );
};

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default IndexPage;
