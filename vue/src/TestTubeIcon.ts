import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TestTubeIcon = defineComponent({
  name: 'TestTubeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'translate(0 1)' }, [
          h('g', { transform: 'rotate(31 24 24)' }, [
          h('path', { d: 'M15 8H33L31 31Q31 41 24 41Q17 41 17 31Z', fill: '#FAEDCD' }),
          h('path', { d: 'M18 22Q24 25 30 21L29 31Q29 39 24 39Q19 39 19 31Z', fill: '#2A9D8F', stroke: 'none' }),
          h('path', { d: 'M12 8H36', fill: 'none', 'stroke-width': sw(4) }),
          h('circle', { cx: '23', cy: '30', r: '3', fill: '#FAEDCD', stroke: 'none' }),
        ]),
        ]),
      );
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default TestTubeIcon;
