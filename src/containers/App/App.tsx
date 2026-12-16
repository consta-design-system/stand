import { useAtom } from '@reatom/react';
import React from 'react';
import { useRoute } from 'react-router5';
import { startsWithSegment } from 'router5-helpers';

import { DocLayout } from '##/components/DocLayout';
import { LazyPage } from '##/components/LazyPage';
import { Header } from '##/containers/Header';
import { LeftSideHeader } from '##/containers/LeftSideHeader';
import { Menu } from '##/containers/Menu';
import { Pages } from '##/containers/Pages';
import { SideLinks } from '##/containers/SideLinks';
import { VariantsPage } from '##/containers/VariantsPage';
import { useDocumentTitle } from '##/hooks/useDocumentTitle';
import {
  breakpointsAtom,
  useBreakpointsSubscriber,
} from '##/modules/breakpoints';
import { pageAtom } from '##/modules/pages';
import { routesNames } from '##/modules/router';

const CustomPage = () => {
  const [page] = useAtom(pageAtom);

  if (page) {
    return <LazyPage id={page.path} />;
  }

  return null;
};

const Null = () => null;

export const App: React.FC = () => {
  const { route } = useRoute();
  const testStartsWithSegment = startsWithSegment(route.name);
  const [breakpoints] = useAtom(breakpointsAtom);

  const DesktopHeader = breakpoints.m ? LeftSideHeader : Null;

  useBreakpointsSubscriber();
  useDocumentTitle();

  if (route.name === routesNames.LIBS_VARIANTS) {
    return <VariantsPage />;
  }

  if (testStartsWithSegment(routesNames.LIBS)) {
    return (
      <DocLayout
        leftSide={
          <>
            <DesktopHeader />
            <Menu />
          </>
        }
        rightSide={<SideLinks />}
        header={<Header />}
      >
        <Pages />
      </DocLayout>
    );
  }

  return <CustomPage />;
};
