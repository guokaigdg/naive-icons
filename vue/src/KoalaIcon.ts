import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const KoalaIcon = defineComponent({
  name: 'KoalaIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 28C8 31 3 22 6 17Q5 11 11 10C17 4 23 10 24 15C27 5 38 6 40 12Q45 14 42 22Q39 29 32 28Z', fill: '#264653' }));
      children.push(h('circle', { cx: '12', cy: '18', r: '4.5', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '18', r: '4.5', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M11 31Q10 16 24 16Q38 16 37 31C37 44 11 44 11 31Z', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '16.5', cy: '26', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31.5', cy: '26', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M19.5 32Q20 23 24 23Q29 23 28.5 32C28 37 19 37 19.5 32Z', fill: '#264653', stroke: 'none' }));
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

export default KoalaIcon;
