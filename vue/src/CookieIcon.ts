import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const CookieIcon = defineComponent({
  name: 'CookieIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '28', cy: '20', r: '14', fill: '#8B5E3C' }));
      children.push(h('circle', { cx: '20', cy: '27', r: '14', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '14', cy: '23', r: '3', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '25', cy: '20', r: '3', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '27', cy: '31', r: '3', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '17', cy: '34', r: '3', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '27', r: '2', fill: '#8B5E3C', stroke: 'none' }));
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

export default CookieIcon;
