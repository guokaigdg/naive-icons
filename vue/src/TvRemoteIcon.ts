import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const TvRemoteIcon = defineComponent({
  name: 'TvRemoteIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(24 24 24)' }, [
          h('rect', { x: '15', y: '7', width: '18', height: '34', rx: '5', fill: '#264653' }),
          h('circle', { cx: '20', cy: '13', r: '3', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '28', cy: '13', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '20', cy: '29', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '28', cy: '29', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '20', cy: '35', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '28', cy: '35', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '24', cy: '21', r: '6', fill: '#2A9D8F', stroke: 'none' }),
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

export default TvRemoteIcon;
